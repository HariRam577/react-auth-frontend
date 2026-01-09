import { useState } from "react";
import BasicDetails from "./BasicDetails";
import MarksDetails from "./MarksDetails";
import PaymentDetails from "./PaymentDetails";

const StudentComponent = () => {
  const [step, setStep] = useState(1);
  const [studentId, setStudentId] = useState(null);

  return (
    <div>
      {step === 1 && (
        <BasicDetails
          onSuccess={(id) => {
            setStudentId(id);
            setStep(2);
          }}
        />
      )}

      {step === 2 && (
        <MarksDetails studentId={studentId} onSuccess={() => setStep(3)} />
      )}

      {step === 3 && <PaymentDetails studentId={studentId} />}
    </div>
  );
};

export default StudentComponent;
