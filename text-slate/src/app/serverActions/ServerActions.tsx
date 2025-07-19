'use server'

export async function createMessage(formData: FormData) {
  const content = formData.get('message');
  console.log ("I want to check that this is being run at all..." + content);
}