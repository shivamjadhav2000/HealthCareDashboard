import React, {
  createContext,
  useEffect,
  useContext,
  useState,
  ReactNode,
} from "react";
import { Patient } from "../interfaces/Patients";
import PatientData from './Patients.json';
interface ConfigDataContextType {
  patientData: Patient[] | null;
  setPatientData: (data: Patient[]) => void;
  selectedPatient: Patient | null;
  handlePatientSelect: (patient: Patient) => void;
}

export const ConfigDataContext = createContext<
  ConfigDataContextType | undefined
>(undefined);
const baseUrl = "https://fedskillstest.coalitiontechnologies.workers.dev";

const saveDataToJson = async (data: Patient[]) => {
  const json = JSON.stringify(data, null, 2);
  const blob = new Blob([json], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "patientData.json";
  a.click();
  URL.revokeObjectURL(url);
};

export const ConfigDataProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [patientData, setPatientData] = useState<Patient[] | null>(null);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const fetchPatientData = async () => {
    const username = "coalition";
    const password = "skills-test";
    const auth = btoa(`${username}:${password}`);
    try {
      const response = await fetch(baseUrl, {
        headers: { Authorization: `Basic ${auth}` },
      });

      if (!response.ok) throw new Error("Network response was not ok");

      const data: Patient[] = await response.json();
      // save data in json file
      await saveDataToJson(data);
      setPatientData(data);
      setSelectedPatient(data[0]);
    } catch (error) {
      console.warn(error);
    }
  };
  const handlePatientSelect = (patient: Patient) => {
    setSelectedPatient(patient);
  };

  useEffect(() => {
    // read from file which is same directory
    setPatientData(PatientData);
    setSelectedPatient(PatientData[0]);
    // read from api
    // fetchPatientData();
  }, [baseUrl]);

  return (
    <ConfigDataContext.Provider
      value={{
        patientData,
        setPatientData,
        selectedPatient,
        handlePatientSelect,
      }}
    >
      {children}
    </ConfigDataContext.Provider>
  );
};
export const useConfigData = (): ConfigDataContextType => {
  const context = useContext(ConfigDataContext);
  if (!context)
    throw new Error("useConfigData must be used within a ConfigDataProvider");
  return context;
};
