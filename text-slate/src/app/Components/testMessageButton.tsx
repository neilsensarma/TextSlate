"use client"

import React from 'react'
import { Id } from '../../../convex/_generated/dataModel'
import { useMutation } from 'convex/react';
import { api } from '../../../convex/_generated/api';
import { useEffect } from 'react';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { createMessageSchema } from '@/lib/zod';
import { createMessage } from '../../../convex/messages';

type Props = {
    conversationId: string;
}
type MessageFormData = {
    content: string,
    sentByCurrentUser?: boolean,
    //translation?: string,
    createdAt?: number,
};

const TestMessageButton = ({conversationId}: Props) => {

  return (
    <button onClick={() => console.log("TestMessageButton clicked! " + conversationId)}>Generate A text from XYZ</button>
  )
}

export default TestMessageButton;