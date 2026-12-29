import { redirect } from 'next/navigation';

export default function FreeCheckUpRedirect() {
  redirect('/audit');
}
