'use client';

import { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { SAAZ_LINES } from '@/content/saaz';
import { SteppedButton } from '@/components/ui/SteppedButton';
import { SteppedLabel } from '@/components/ui/SteppedLabel';
import { SaazSprite } from '@/components/saaz/SaazSprite';
import { trackCheckup } from '@/lib/analytics';

const checkupSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.'),
  business: z.string().trim().min(2, 'Please enter your business name.'),
  contact: z.string().trim().min(5, 'Please enter a phone number or email address.'),
});

type CheckupFormValues = z.infer<typeof checkupSchema>;

export function CheckupForm() {
  const [submitted, setSubmitted] = useState<CheckupFormValues | null>(null);
  const successRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (submitted && successRef.current) {
      successRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [submitted]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CheckupFormValues>({
    resolver: zodResolver(checkupSchema),
    defaultValues: {
      name: '',
      business: '',
      contact: '',
    },
  });

  const onSubmit = (values: CheckupFormValues) => {
    trackCheckup('form', 'checkup-page');
    setSubmitted(values);
  };

  if (submitted) {
    return (
      <div
        ref={successRef}
        className="scroll-mt-24 bg-ink text-offwhite border border-cap-grey/20 p-7 sm:p-10 space-y-6 text-center"
      >
        <div className="flex justify-center">
          <div className="w-36 sm:w-40">
            <SaazSprite
              kind="animation"
              name="approves"
              alt="saaz approving your booking request"
              className="w-full"
            />
          </div>
        </div>
        <div className="space-y-2">
          <SteppedLabel tone="blue">Request received</SteppedLabel>
          <h3 className="headline-tight text-4xl sm:text-5xl text-offwhite pt-2">
            <span className="font-italic-accent font-normal">
              {SAAZ_LINES.bookingDone}
            </span>
          </h3>
          <p className="text-sm sm:text-base text-cap-grey max-w-md mx-auto leading-[1.45]">
            Thanks, {submitted.name}. We noted {submitted.business} and will reach out on{' '}
            {submitted.contact} to lock your free 20-minute check-up.
          </p>
          <p className="text-xs text-cap-grey/75 pt-1">
            Prototype mode: submissions are not emailed yet.
          </p>
        </div>
        <SteppedButton
          variant="offwhite"
          size="sm"
          onClick={() => {
            setSubmitted(null);
            reset();
          }}
        >
          Send another request
        </SteppedButton>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="bg-ink text-offwhite border border-cap-grey/20 p-6 sm:p-8 space-y-5"
    >
      <div className="space-y-1">
        <h2 className="text-2xl font-bold tracking-[-0.02em] text-offwhite">
          Or leave your details
        </h2>
        <p className="text-sm text-cap-grey">
          Three short fields. No spam, no long intake form.
        </p>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="checkup-name" className="block text-sm font-semibold text-offwhite">
          Your name
        </label>
        <input
          id="checkup-name"
          type="text"
          autoComplete="name"
          placeholder="e.g. Rohan Mehta"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? 'checkup-name-error' : undefined}
          {...register('name')}
          className="w-full bg-cap-navy border border-cap-grey/25 px-4 py-3 text-sm text-offwhite placeholder:text-cap-grey/60 focus:border-brand-blue focus-visible:outline-2 focus-visible:outline-offwhite"
        />
        {errors.name ? (
          <p id="checkup-name-error" className="text-xs text-warm-tan">
            {errors.name.message}
          </p>
        ) : null}
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="checkup-business"
          className="block text-sm font-semibold text-offwhite"
        >
          Business name
        </label>
        <input
          id="checkup-business"
          type="text"
          autoComplete="organization"
          placeholder="e.g. Mehta Home Goods"
          aria-invalid={Boolean(errors.business)}
          aria-describedby={errors.business ? 'checkup-business-error' : undefined}
          {...register('business')}
          className="w-full bg-cap-navy border border-cap-grey/25 px-4 py-3 text-sm text-offwhite placeholder:text-cap-grey/60 focus:border-brand-blue focus-visible:outline-2 focus-visible:outline-offwhite"
        />
        {errors.business ? (
          <p id="checkup-business-error" className="text-xs text-warm-tan">
            {errors.business.message}
          </p>
        ) : null}
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="checkup-contact"
          className="block text-sm font-semibold text-offwhite"
        >
          Phone or email
        </label>
        <input
          id="checkup-contact"
          type="text"
          autoComplete="tel email"
          placeholder="+91 98000 00000 or you@business.in"
          aria-invalid={Boolean(errors.contact)}
          aria-describedby={errors.contact ? 'checkup-contact-error' : undefined}
          {...register('contact')}
          className="w-full bg-cap-navy border border-cap-grey/25 px-4 py-3 text-sm text-offwhite placeholder:text-cap-grey/60 focus:border-brand-blue focus-visible:outline-2 focus-visible:outline-offwhite"
        />
        {errors.contact ? (
          <p id="checkup-contact-error" className="text-xs text-warm-tan">
            {errors.contact.message}
          </p>
        ) : null}
      </div>

      <SteppedButton
        type="submit"
        size="lg"
        disabled={isSubmitting}
        className="w-full"
      >
        {isSubmitting ? 'Sending...' : 'Request free check-up'}
      </SteppedButton>
    </form>
  );
}
