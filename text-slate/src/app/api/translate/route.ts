// app/api/translate/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

interface TranslationRequest {
  text: string;
  sourceLang: string;
  targetLang: string;
  requestBackTranslation?: boolean;
  requestTone?: boolean;
  overrideTone?: string;
}

interface TranslationResponse {
  translatedText: string;
  backTranslation?: string;
  detectedLanguage?: string;
  detectedTone?: string;
  error?: string;
}

// Language code to name mapping for better prompts
const languageNames: Record<string, string> = {
  auto: 'auto-detect',
  en: 'English',
  es: 'Spanish',
  fr: 'French',
  de: 'German',
  it: 'Italian',
  pt: 'Portuguese',
  ru: 'Russian',
  ja: 'Japanese',
  ko: 'Korean',
  zh: 'Chinese',
  ar: 'Arabic',
  hi: 'Hindi',
};

// Tone options for translation adjustment
const toneDescriptions: Record<string, string> = {
  neutral: 'neutral and balanced tone',
  formal: 'formal, professional, and respectful tone',
  informal: 'casual, friendly, and relaxed tone',
  polite: 'polite, courteous, and considerate tone',
  friendly: 'warm, approachable, and friendly tone',
  professional: 'business-appropriate and professional tone',
  enthusiastic: 'energetic, positive, and enthusiastic tone',
  apologetic: 'apologetic, expressing regret or sorry tone',
  urgent: 'urgent, time-sensitive, and pressing tone',
  grateful: 'thankful, appreciative, and grateful tone'
};

export async function POST(request: NextRequest): Promise<NextResponse<TranslationResponse>> {
  try {
    // Validate API key
    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { error: 'GEMINI_API_KEY not configured', translatedText: '' },
        { status: 500 }
      );
    }

    // Parse request body
    const body: TranslationRequest = await request.json();
    const { text, sourceLang, targetLang, requestBackTranslation, requestTone, overrideTone } = body;

    // Validate input
    if (!text || !text.trim()) {
      return NextResponse.json(
        { error: 'Text is required', translatedText: '' },
        { status: 400 }
      );
    }

    if (!targetLang || targetLang === 'auto') {
      return NextResponse.json(
        { error: 'Target language is required', translatedText: '' },
        { status: 400 }
      );
    }

    // Create the model
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    // Build the prompt for translation with tone analysis/correction
    let prompt: string;
    let detectLanguagePrompt = '';
    
    if (sourceLang === 'auto') {
      if (requestTone && !overrideTone) {
        // Auto-detect language + detect tone + translate
        detectLanguagePrompt = `Analyze the following text and provide:
1. The detected language
2. The overall tone/style (choose from: neutral, formal, informal, polite, friendly, professional, enthusiastic, apologetic, urgent, grateful)
3. Translation to ${languageNames[targetLang]}

Format your response as:
Language: [detected language name]
Tone: [detected tone]
Translation: [translated text]

Text to analyze and translate:
"${text}"`;
      } else if (overrideTone) {
        // Auto-detect language + apply specific tone + translate
        detectLanguagePrompt = `Detect the language of the following text, then translate it to ${languageNames[targetLang]} using a ${toneDescriptions[overrideTone]}.

Format your response as:
Language: [detected language name]
Translation: [translated text with applied tone]

Text to translate:
"${text}"`;
      } else {
        // Simple auto-detect + translate
        detectLanguagePrompt = `First, identify the language of the following text. Then translate it to ${languageNames[targetLang]}. 

Format your response as:
Language: [detected language name]
Translation: [translated text]

Text to analyze and translate:
"${text}"`;
      }
      prompt = detectLanguagePrompt;
    } else {
      // Known source language
      if (requestTone && !overrideTone) {
        // Detect tone + translate
        prompt = `Analyze the tone/style of the following ${languageNames[sourceLang]} text (choose from: neutral, formal, informal, polite, friendly, professional, enthusiastic, apologetic, urgent, grateful), then translate it to ${languageNames[targetLang]}.

Format your response as:
Tone: [detected tone]
Translation: [translated text]

Text to analyze and translate:
"${text}"`;
      } else if (overrideTone) {
        // Apply specific tone + translate
        prompt = `Translate the following text from ${languageNames[sourceLang]} to ${languageNames[targetLang]} using a ${toneDescriptions[overrideTone]}:

"${text}"`;
      } else {
        // Simple translate
        prompt = `Translate the following text from ${languageNames[sourceLang]} to ${languageNames[targetLang]}. Only return the translated text, nothing else:

"${text}"`;
      }
    }

    // Generate translation
    const result = await model.generateContent(prompt);
    const response = await result.response;
    let responseText = response.text().trim();

    let translatedText = '';
    let detectedLanguage = '';
    let detectedTone = '';

    // Parse response based on format
    if (sourceLang === 'auto' && (requestTone || overrideTone)) {
      const languageMatch = responseText.match(/Language:\s*([^\n]+)/i);
      const toneMatch = responseText.match(/Tone:\s*([^\n]+)/i);
      const translationMatch = responseText.match(/Translation:\s*([^]*)/i);
      
      if (languageMatch && translationMatch) {
        const detectedLangName = languageMatch[1].trim();
        translatedText = translationMatch[1].trim().replace(/^["']|["']$/g, '');
        
        if (toneMatch && requestTone) {
          detectedTone = toneMatch[1].trim().toLowerCase();
        }
        
        // Map detected language name back to code
        const langEntry = Object.entries(languageNames).find(([code, name]) => 
          name.toLowerCase() === detectedLangName.toLowerCase()
        );
        detectedLanguage = langEntry ? langEntry[0] : '';
      } else {
        translatedText = responseText.replace(/^["']|["']$/g, '');
      }
    } else if (sourceLang !== 'auto' && requestTone && !overrideTone) {
      const toneMatch = responseText.match(/Tone:\s*([^\n]+)/i);
      const translationMatch = responseText.match(/Translation:\s*([^]*)/i);
      
      if (toneMatch && translationMatch) {
        detectedTone = toneMatch[1].trim().toLowerCase();
        translatedText = translationMatch[1].trim().replace(/^["']|["']$/g, '');
      } else {
        translatedText = responseText.replace(/^["']|["']$/g, '');
      }
    } else {
      translatedText = responseText.replace(/^["']|["']$/g, '');
    }

    const result_obj: TranslationResponse = {
      translatedText,
      ...(detectedLanguage && { detectedLanguage }),
      ...(detectedTone && { detectedTone }),
    };

    // Optionally perform back translation for verification
    if (requestBackTranslation && translatedText) {
      try {
        const backTranslationSourceLang = detectedLanguage || (sourceLang === 'auto' ? 'en' : sourceLang);
        const backPrompt = `Translate the following text from ${languageNames[targetLang]} to ${languageNames[backTranslationSourceLang]}. Only return the translated text, nothing else:

"${translatedText}"`;
        
        const backResult = await model.generateContent(backPrompt);
        const backResponse = await backResult.response;
        const backTranslation = backResponse.text().trim().replace(/^["']|["']$/g, '');
        
        result_obj.backTranslation = backTranslation;
      } catch (backError) {
        // Don't fail the main translation if back translation fails
        console.warn('Back translation failed:', backError);
      }
    }

    return NextResponse.json(result_obj);

  } catch (error) {
    console.error('Translation error:', error);
    
    // Handle specific Gemini API errors
    if (error instanceof Error) {
      if (error.message.includes('API_KEY_INVALID')) {
        return NextResponse.json(
          { error: 'Invalid API key', translatedText: '' },
          { status: 401 }
        );
      }
      if (error.message.includes('RATE_LIMIT')) {
        return NextResponse.json(
          { error: 'Rate limit exceeded. Please try again later.', translatedText: '' },
          { status: 429 }
        );
      }
    }

    return NextResponse.json(
      { error: 'Translation failed. Please try again.', translatedText: '' },
      { status: 500 }
    );
  }
}

export async function GET(): Promise<NextResponse> {
  return NextResponse.json(
    { error: 'Method not allowed. Use POST.' },
    { status: 405 }
  );
}