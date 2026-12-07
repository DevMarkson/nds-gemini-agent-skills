import { type FormEvent, useRef, useState } from 'react';
import {
  ArrowRight,
  Breadcrumb,
  Button,
  DateInput,
  ErrorSummary,
  type ErrorSummaryItem,
  FileUpload,
  Select,
  Stepper,
  TextInput,
} from '@nigerian-design-system/react';

export function ApplicationFormStep() {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [stateCode, setStateCode] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const summaryRef = useRef<HTMLDivElement>(null);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!fullName.trim()) nextErrors['full-name'] = 'Enter your full name';
    if (!phone.trim()) nextErrors['phone-number'] = 'Enter a valid Nigerian phone number';
    if (!stateCode) nextErrors['state'] = 'Select your state';

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      queueMicrotask(() => summaryRef.current?.focus());
    }
  }

  const summaryItems: ErrorSummaryItem[] = Object.entries(errors).map(([id, text]) => ({
    href: `#${id}`,
    text,
  }));

  return (
    <section aria-labelledby="step-title">
      <Breadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services', parent: true },
        ]}
        current="Apply for clearance"
      />

      <Stepper
        layout="compact"
        label="Application progress"
        progress={0.5}
        statusText="Step 2 of 4"
        currentLabel="Applicant details"
      />

      {summaryItems.length > 0 && (
        <ErrorSummary
          ref={summaryRef}
          title="There is a problem"
          errors={summaryItems}
        />
      )}

      <h1 id="step-title">Applicant details</h1>
      <p>Fields marked * are required.</p>

      <form onSubmit={handleSubmit} noValidate>
        <TextInput
          id="full-name"
          name="full-name"
          label="Full name"
          hint="As it appears on your NIN"
          value={fullName}
          onChange={e => setFullName(e.target.value)}
          errorMessage={errors['full-name']}
          autoComplete="name"
          required
        />

        <TextInput
          id="phone-number"
          name="phone-number"
          label="Phone number"
          fieldType="phone"
          hint="Like 0803 123 4567"
          value={phone}
          onChange={e => setPhone(e.target.value)}
          errorMessage={errors['phone-number']}
          autoComplete="tel-national"
          required
        />

        <Select
          id="state"
          name="state"
          label="State"
          hint="Where you live, so we can route your application"
          value={stateCode}
          onChange={e => setStateCode(e.target.value)}
          errorMessage={errors['state']}
          required
        >
          <option value="">Select a state</option>
          <option value="fct">Federal Capital Territory</option>
          <option value="lagos">Lagos</option>
          <option value="kano">Kano</option>
          <option value="rivers">Rivers</option>
        </Select>

        <DateInput
          mode="typed"
          legend="Date of birth"
          hint="For example, 27 3 2007"
          fieldId="dob"
          hintId="dob-hint"
          required
        />

        <FileUpload
          label="Upload your ID document"
          inputId="id-doc"
          name="id-doc"
          accept=".pdf,.jpg,.jpeg,.png"
          hint="PDF, JPG or PNG. Maximum 5MB."
          hintId="id-doc-hint"
          required
        />

        <Button type="submit" variant="primary" size="md" icon={<ArrowRight />}>
          Continue
        </Button>
      </form>
    </section>
  );
}
