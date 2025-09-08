'use client';
import { TextInput } from '@repo/ui/text-input';
import { useRouter } from 'next/navigation';
import { useRef } from 'react';
export default function Home() {
  const Router = useRouter();
  const ref = useRef('');
  return (
    <div style={{
      height: '100vh',
      width: '100vw',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'black',
    }}>
      <TextInput onChange={(e)=>{
        ref.current = e.target.value;
      }} size='small' placeholders='Room Name'></TextInput>
      <button onClick={()=>{
        Router.push('/chat/'+ref.current);
      }}>Join Room</button>
    </div>
  );
}
