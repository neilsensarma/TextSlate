import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Send, Globe, MessageCircle } from 'lucide-react';
import { useMutation } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { Id } from "../../../convex/_generated/dataModel";
import { useQuery } from 'convex/react';
import { cn } from '@/lib/utils';


interface Message {
  content: string;
  translation: string;
  sentByCurrentUser: boolean;
  tone?: string;
  createdAt: number;
}

interface ChatInputProps {
  onSendMessage: (message: string, translatedMessage: string, tone: string, backTranslation?: string) => void;
  targetLanguage?: string;
  sourceLanguage?: string;
  geminiApiKey: string;
  conversationId: Id<"people">;
  conversationHistory?: Message[]; // Add this prop
}

type Tone = 
  | 'neutral'
  | 'happy'
  | 'enthusiastic'
  | 'sad'
  | 'angry'
  | 'funny'
  | 'thinking'
  | 'sympathetic';

const toneOptions: { value: Tone; label: string; description: string }[] = [
  { value: 'neutral', label: 'Neutral', description: 'Balanced and objective' },
  { value: 'happy', label: '😁 happy', description: 'Smiling and happy' },
  { value: 'enthusiastic', label: '🤩 enthusiastic', description: 'Energetic and excited' },
  { value: 'sad', label: '😢 sad', description: 'sad and blue'},
  { value: 'funny', label: '😎 funny', description: 'in a joking way'},
  { value: 'thinking', label: '🤔 thinking', description: 'considering and pondering'},
  { value: 'sympathetic', label: '💕 sympathetic', description: 'considerate and warm'},
  { value: 'angry', label: '😡 angry', description: 'angry' }
];

const ChatInputTranslator: React.FC<ChatInputProps> = ({
  onSendMessage,
  targetLanguage = 'English',
  sourceLanguage = 'English',
  geminiApiKey,
  conversationId,
  conversationHistory = [] // Add default empty array
}) => {
  const [message, setMessage] = useState('');
  const [translatedMessage, setTranslatedMessage] = useState('');
  const [backTranslation, setBackTranslation] = useState('');
  const [detectedTone, setDetectedTone] = useState<Tone>('neutral');
  const [selectedTone, setSelectedTone] = useState<Tone>('neutral');
  const [isProcessing, setIsProcessing] = useState(false);
  const [translationEnabled, setTranslationEnabled] = useState(true);
  const [verificationEnabled, setVerificationEnabled] = useState(false);
  
  // Use refs to track the latest values and prevent stale closures
  const messageRef = useRef(message);
  const selectedToneRef = useRef(selectedTone);
  const translationEnabledRef = useRef(translationEnabled);
  const verificationEnabledRef = useRef(verificationEnabled);
  
  // Update refs when state changes
  useEffect(() => { messageRef.current = message; }, [message]);
  useEffect(() => { selectedToneRef.current = selectedTone; }, [selectedTone]);
  useEffect(() => { translationEnabledRef.current = translationEnabled; }, [translationEnabled]);
  useEffect(() => { verificationEnabledRef.current = verificationEnabled; }, [verificationEnabled]);

  const sendMessage = useMutation(api.messages.sendMessage);

  const person = useQuery(api.people.getUserById, {id: conversationId});
  
  // Query conversation history directly (adjust API call based on your schema)
  const messages = useQuery(api.messages.getMessagesById, {user: person?._id as Id<"people">});

  // Helper function to format conversation history for context
  const formatConversationHistory = (history: Message[], maxMessages = 10): string => {
    if (!history.length) return "This is the beginning of the conversation.";
    
    // Take the most recent messages (limit to prevent token overflow)
    const recentMessages = history.slice(-maxMessages);
    
    const formattedHistory = recentMessages.map((msg) => {
      const speaker = msg.sentByCurrentUser ? "User" : "Assistant";
      const tone = msg.tone ? ` (${msg.tone} tone)` : "";
      return `${speaker}${tone}: "${msg.content}"${msg.translation && msg.translation !== msg.content ? ` [Translation: "${msg.translation}"]` : ""}`;
    }).join('\n');
    
    return `Previous conversation:\n${formattedHistory}\n\n`;
  };

  // Single Gemini API call function
  const callGeminiAPI = async (prompt: string): Promise<string> => {
    try {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite-preview-06-17	:generateContent?key=${geminiApiKey}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: prompt
            }]
          }]
        })
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data.candidates[0]?.content?.parts[0]?.text || '';
    } catch (error) {
      console.error('Gemini API error:', error);
      throw error;
    }
  };

  // First step: Detect tone and update dropdown
  const detectTone = async (text: string): Promise<Tone> => {
    if (!text.trim()) return 'neutral';

    try {
      const toneDetectionPrompt = `Please analyze the tone of this message and respond with ONLY the tone from these options: neutral, happy, enthusiastic, sad, angry, funny, thinking, sympathetic

Message: "${text}"

Respond with just the tone word, nothing else:`;

      const response = await callGeminiAPI(toneDetectionPrompt);
      const detectedToneRaw = response.trim().toLowerCase() as Tone;
      const validTones = toneOptions.map(option => option.value);
      return validTones.includes(detectedToneRaw) ? detectedToneRaw : 'neutral';
    } catch (error) {
      console.error('Error detecting tone:', error);
      return 'neutral';
    }
  };

  // Second step: Translate with the selected tone
  const translateWithTone = async (text: string, tone: Tone): Promise<{
    translation: string;
    backTranslation?: string;
  }> => {
    if (!text.trim() && text.length > 1) return { translation: '' };

    try {
      const translationPrompt = `Translate this message to ${targetLanguage} in a ${tone} tone. Also provide a back translation to ${sourceLanguage} for verification.

Message: "${text}"

Please respond in this exact format:
TRANSLATION: [translation_in_target_language]
BACK_TRANSLATION: [back_translation_in_source_language]`;

      const response = await callGeminiAPI(translationPrompt);
      
      // Parse the response
      const lines = response.split('\n').filter(line => line.trim());
      let translation = '';
      let backTranslation = '';

      for (const line of lines) {
        if (line.startsWith('TRANSLATION:')) {
          translation = line.replace('TRANSLATION:', '').trim();
        } else if (line.startsWith('BACK_TRANSLATION:')) {
          backTranslation = line.replace('BACK_TRANSLATION:', '').trim();
        }
      }

      return {
        translation,
        backTranslation
      };
    } catch (error) {
      console.error('Error translating:', error);
      return { translation: '' };
    }
  };

  // Optimized debounce - only one active call at a time
  const debounceRef = useRef<NodeJS.Timeout | null>(null);
  const activeRequestRef = useRef<AbortController | null>(null);
  const isInitialToneDetectionRef = useRef(true);

  const debouncedProcess = useCallback(
    async (text: string, isUserTyping: boolean = true) => {
      // Cancel any existing timeout
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }

      // Cancel any active request
      if (activeRequestRef.current) {
        activeRequestRef.current.abort();
      }

      debounceRef.current = setTimeout(async () => {
        if (!translationEnabledRef.current || !text.trim()) {
          setTranslatedMessage('');
          setBackTranslation('');
          setDetectedTone('neutral');
          if (isUserTyping) {
            setSelectedTone('neutral');
          }
          return;
        }

        setIsProcessing(true);
        
        try {
          const controller = new AbortController();
          activeRequestRef.current = controller;

          // Step 1: Detect tone and update dropdown (only when user is typing, not when manually changing tone)
          if (isUserTyping) {
            const tone = await detectTone(text);
            if (!controller.signal.aborted) {
              setDetectedTone(tone);
              setSelectedTone(tone); // Auto-update the dropdown
            }
          }

          // Step 2: Translate with the current selected tone
          const result = await translateWithTone(text, selectedToneRef.current);
          
          // Only update if this request wasn't cancelled
          if (!controller.signal.aborted) {
            setTranslatedMessage(result.translation);
            if (result.backTranslation) {
              setBackTranslation(result.backTranslation);
            }
          }
        } catch (error) {
          if (error instanceof Error && error.name !== 'AbortError') {
            console.error('Processing error:', error);
          }
        } finally {
          setIsProcessing(false);
          activeRequestRef.current = null;
        }
      }, 1000); // Debounce for 1 second
    },
    [geminiApiKey, targetLanguage, sourceLanguage]
  );

  // Effect for processing message when user types
  useEffect(() => {
    if (message.trim()) {
      debouncedProcess(message, true); // true = user is typing
    } else {
      setTranslatedMessage('');
      setBackTranslation('');
      setDetectedTone('neutral');
      setSelectedTone('neutral');
    }
  }, [message, debouncedProcess]);

  // Effect for re-translating when tone is manually changed
  useEffect(() => {
    if (message.trim()) {
      debouncedProcess(message, false); // false = user changed tone manually
    }
  }, [selectedTone, debouncedProcess]);

  // Generate AI response with conversation context
  const generateAIResponse = async (userMessage: string, translatedMessage: string, tone: string): Promise<{responseInTargetLanguage: string, responseInSourceLanguage: string}> => {
    try {
      // Format conversation history for context (use messages from query if conversationHistory prop is empty)
      const historyToUse = conversationHistory.length > 0 ? conversationHistory : messages || [];
      const conversationContext = formatConversationHistory(historyToUse);
      
      // Enhanced prompt with conversation context
      const dualResponsePrompt = `${conversationContext}You are ${person?.bio}. 

Based on the conversation history above, the user just sent a new message with a ${tone} tone:

User's message (${sourceLanguage}): "${userMessage}"
User's translated message (${targetLanguage}): "${translatedMessage}"

Please provide contextually appropriate responses that consider the conversation history in both languages in this exact format:
RESPONSE_${targetLanguage.toUpperCase()}: [your_response_in_target_language]
RESPONSE_${sourceLanguage.toUpperCase()}: [your_response_in_source_language]`;

      const response = await callGeminiAPI(dualResponsePrompt);
      
      // Parse the dual response
      const lines = response.split('\n').filter(line => line.trim());
      let responseInTargetLanguage = 'I apologize, but I could not generate a response at this time.';
      let responseInSourceLanguage = 'I apologize, but I could not generate a response at this time.';

      for (const line of lines) {
        if (line.startsWith(`RESPONSE_${targetLanguage.toUpperCase()}:`)) {
          responseInTargetLanguage = line.replace(`RESPONSE_${targetLanguage.toUpperCase()}:`, '').trim();
        } else if (line.startsWith(`RESPONSE_${sourceLanguage.toUpperCase()}:`)) {
          responseInSourceLanguage = line.replace(`RESPONSE_${sourceLanguage.toUpperCase()}:`, '').trim();
        }
      }

      return { responseInTargetLanguage, responseInSourceLanguage };
    } catch (error) {
      console.error('Error generating AI response:', error);
      return {
        responseInTargetLanguage: 'Sorry, I encountered an error while generating a response.',
        responseInSourceLanguage: 'Sorry, I encountered an error while generating a response.'
      };
    }
  };

  const handleGeneration = async (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim()) {
      const currentMessage = message;
      const currentTranslation = translatedMessage;
      const currentTone = selectedTone;
      console.log(currentTone as string);
    }
  }
  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim()) {
      onSendMessage(message, translatedMessage, selectedTone, backTranslation);
      
      const currentMessage = message;
      const currentTranslation = translatedMessage;
      const currentTone = selectedTone;
      console.log(currentTone as string);
      
      // Clear the form
      setMessage('');
      setTranslatedMessage('');
      setBackTranslation('');
      setDetectedTone('neutral');
      setSelectedTone('neutral');
      
      try {
        // Send to database
        console.log("this is the current Tone: " + {currentTone});
        await sendMessage({
          user: conversationId,
          content: currentMessage,
          sentByCurrentUser: true,
          translation: currentTranslation,
          createdAt: Date.now(),
          tone: currentTone as string
        });
        
        // Generate AI response with conversation context
        console.log('🤖 Generating AI response with conversation context...');
        const aiResponse = await generateAIResponse(currentMessage, currentTranslation, currentTone);
        
        console.log(`🤖 AI Response in ${targetLanguage}:`, aiResponse.responseInTargetLanguage);
        console.log(`🤖 AI Response in ${sourceLanguage}:`, aiResponse.responseInSourceLanguage);

        const aiTone = await detectTone(aiResponse.responseInSourceLanguage);
        
        await sendMessage({
          user: conversationId,
          content: aiResponse.responseInSourceLanguage,
          sentByCurrentUser: false,
          translation: aiResponse.responseInTargetLanguage,
          createdAt: Date.now(),
          tone: aiTone
        });
        
      } catch (error) {
        console.error('Error in handleSend:', error);
      }
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey && !isProcessing && 
        !(translationEnabled && !translatedMessage && !!message.trim())) {
      e.preventDefault();
      handleSend(e);
    }
  };

  const handleRegeneration = (e: React.FormEvent) => {

  }

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }
      if (activeRequestRef.current) {
        activeRequestRef.current.abort();
      }
    };
  }, []);

  const handleRegenerateTranslation = async () => {
  if (!message.trim()) return;
  
  setIsProcessing(true);
  
  try {
    // Force a new translation with the current selected tone
    const result = await translateWithTone(message, selectedTone);
    setTranslatedMessage(result.translation);
    if (result.backTranslation) {
      setBackTranslation(result.backTranslation);
    }
  } catch (error) {
    console.error('Error regenerating translation:', error);
  } finally {
    setIsProcessing(false);
  }
};

  return (
    <div className="wrapperforPadding w-full p-[16px]">
      <div className="chatAndButtonWrapper relative flex flex-row gap-2 items-end">
        <div className="chatInputwrapper flex flex-col divide-y-1 flex-1 gap-[12px] p-3 border border-gray-300 rounded-lg focus-within:ring-2 focus-within:ring-purple-300 focus-within:border-transparent bg-white">
          
          <div className="holds flex flex-col gap-[12px] pb-[12px] body12">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center space-x-4">
                  <span className="text-sm font-sm text-gray-400 body12">
                    Translating to {targetLanguage} - {selectedTone} tone
                  </span>
                </div> 
              </div>
              
              <div className="flex flex-row gap-2">
                {isProcessing && (
                  <div className="w-4 h-4 border-2 border-purple-600 border-t-transparent rounded-full animate-spin"></div>
                )}
                <p className={cn("body14", {"text-[#8845AC]" : isProcessing}, {"text-gray-500" : !isProcessing})}>
                  {isProcessing ? 'Processing...' : translatedMessage}
                </p>
              </div>

              {/* Back translation display */}
              {verificationEnabled && !isProcessing && (
                <div className="p-2 bg-purple-50 rounded border border-purple-200">
                  {/* <span className="text-xs text-purple-600">Back translation:</span> */}
                  <p className="text-sm text-purple-700 italic body12">{backTranslation}</p>
                </div>
              )}

              {translatedMessage && !isProcessing && (
                <div className="flex flex-row gap-2">
                    <button 
                      className="flex flex-row p-[4px] px-[8px] rounded-md cursor-pointer items-center gap-[4px] bg-[#C75DDE33]/100 text-[#8845AC] body12"
                      onClick={handleRegenerateTranslation}
                      disabled={isProcessing || !message.trim()}
                    >
                      Generate a New Translation
                    </button>
                    <button className="underline cursor-pointer body12 text-[#884BB3]" onClick={() => setVerificationEnabled(!verificationEnabled)}>
                    {/* change text based on state */}
                    {!verificationEnabled? "see back translation" : "hide back translation"}
                  </button>
                </div> 
              )}
          </div>
          {/* holds input below translatiom */}
          <div className="flex items-center justify-between flex-1">
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your message..."
              className="flex-1 resize-none outline-none max-h-[120px] text-gray-900 placeholder-gray-500 body14"
              rows={1}
            />
            
            <div className="flex items-center space-x-2">
              <select
                value={selectedTone}
                onChange={(e) => setSelectedTone(e.target.value as Tone)}
                className="text-sm body12 rounded-xl bg-[#F4DFF8] px-2 py-1 border-r-8 border-transparent focus:ring-2 focus:ring-[#8845AC8C] focus:border-transparent"
                disabled={isProcessing}
              >
                {toneOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                    {detectedTone === option.value && ' (detected)'}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
        
        <button 
          className="px-[16px] py-[6px] my-[12px] bg-[#8845AC] text-white rounded-full hover:bg-purple-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex-shrink-0" 
          onClick={handleSend} 
          disabled={!message.trim() || isProcessing || (translationEnabled && !translatedMessage && !!message.trim())}
          title={isProcessing ? "Processing..." : (translationEnabled && !translatedMessage && !!message.trim()) ? "Waiting for translation..." : ""}
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default ChatInputTranslator;