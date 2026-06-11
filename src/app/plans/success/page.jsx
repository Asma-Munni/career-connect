import { createSubscription } from '@/lib/actions/subscriptions'
import { stripe } from '@/lib/stripe'
import Link from 'next/link'
import { redirect } from 'next/navigation'

export default async function Success({ searchParams }) {
  const { session_id } =await searchParams; // no await here
 console.log(session_id);
  if (!session_id)
    throw new Error('Please provide a valid session_id (`cs_test_...`)');

  const session = await stripe.checkout.sessions.retrieve(session_id, {
    expand: ['line_items', 'payment_intent']
  });

  const { status, customer_details, metadata } = session;
  const customerEmail = customer_details?.email;

  if (status === 'open') {
    redirect('/'); // no return needed
  }

  if (status === 'complete') {
    if (!metadata?.planId) throw new Error("Plan ID missing in session metadata");

    const subsInfo = {
      email: customerEmail,
      planId: metadata.planId
    };

    const result = await createSubscription(subsInfo);
   console.log(result);
    return (
      <section className='min-h-screen bg-black text-white flex flex-col items-center justify-center p-10'>
        <div className='max-w-xl w-full rounded-2xl border border-cyan-500 p-8 bg-zinc-900 shadow-2xl text-center'>
          <h1 className='text-3xl font-bold mb-4'>Subscription Successful!</h1>
          <p className='mb-6 text-zinc-400'>
            We appreciate your business! A confirmation email will be sent to <strong>{customerEmail}</strong>.
            If you have any questions, please email <a href="mailto:orders@example.com" className='text-cyan-400'>orders@example.com</a>.
          </p>
          <Link 
            href="/"
            className="inline-block px-6 py-3 rounded-lg bg-cyan-500 text-black font-semibold hover:bg-cyan-400 transition"
          >
            Back To Home
          </Link>
        </div>
      </section>
    );
  }
}