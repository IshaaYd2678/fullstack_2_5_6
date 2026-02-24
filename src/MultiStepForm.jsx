import React, { useState } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';

const step1Schema = yup.object().shape({
  user: yup.string().required('User is required').min(3, 'User must be at least 3 characters'),
});
const step2Schema = yup.object().shape({
  password: yup.string().required('Password is required').min(3, 'Password must be at least 3 characters'),
});
const step3Schema = yup.object().shape({
  profilePic: yup.mixed(),
});

function Step1({ onNext, methods }) {
  return (
    <form onSubmit={methods.handleSubmit(onNext)}>
      <input type="text" placeholder="Enter User Id" {...methods.register('user')} />
      {methods.formState.errors.user && <span>{methods.formState.errors.user.message}</span>}
      <br /><br />
      <button type="submit">Next</button>
    </form>
  );
}

function Step2({ onNext, onBack, methods }) {
  return (
    <form onSubmit={methods.handleSubmit(onNext)}>
      <input type="password" placeholder="Enter User Password" {...methods.register('password')} />
      {methods.formState.errors.password && <span>{methods.formState.errors.password.message}</span>}
      <br /><br />
      <button type="button" onClick={onBack}>Back</button>
      <button type="submit">Next</button>
    </form>
  );
}

function Step3({ onBack, methods }) {
  return (
    <form onSubmit={methods.handleSubmit((data) => alert('Form submitted!'))}>
      <input type="file" {...methods.register('profilePic')} />
      <br /><br />
      <button type="button" onClick={onBack}>Back</button>
      <button type="submit">Submit</button>
    </form>
  );
}

export default function MultiStepForm() {
  const [step, setStep] = useState(1);
  const methods = useForm({ resolver: yupResolver(step === 1 ? step1Schema : step === 2 ? step2Schema : step3Schema) });

  const handleNext = () => setStep((s) => s + 1);
  const handleBack = () => setStep((s) => s - 1);

  return (
    <FormProvider {...methods}>
      <div>
        <h2>Multi-Step Form</h2>
        {step === 1 && <Step1 onNext={handleNext} methods={methods} />}
        {step === 2 && <Step2 onNext={handleNext} onBack={handleBack} methods={methods} />}
        {step === 3 && <Step3 onBack={handleBack} methods={methods} />}
      </div>
    </FormProvider>
  );
}
