import {
  useState,
  createContext,
  useEffect,
  useContext,
  ReactNode,
} from "react";

interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  season: string;
  type: string;
  icon: React.ComponentType<any>;
  description: string;
  requirements: string[];
  salary: string;
  benefits: string[];
}

interface JobContextType {
  appliedJobs: Job[];
  addAppliedJob: (job: Job) => void;
}

const JobContext = createContext<JobContextType | null>(null);

export default function JobProvider({ children }: { children: ReactNode }) {
  const [appliedJobs, setAppliedJobs] = useState<Job[]>([]);

  const addAppliedJob = (job: Job) => {
    setAppliedJobs((prev) => [...prev, job]);
  };

  return (
    <JobContext.Provider value={{ appliedJobs, addAppliedJob }}>
      {children}
    </JobContext.Provider>
  );
}

export function useJobs() {
  const context = useContext(JobContext);

  if (!context) {
    throw new Error("useJobs must be used within JobProvider");
  }
  return context;
}
