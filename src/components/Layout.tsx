import React from "react";
import Navbar from "./Navbar";
import "./Layout.css";
import Card from "./Card";
import { useState } from "react";
import { useConfigData } from "../contexts/configData";
import { DiagnosisHistoryEntry } from "../interfaces/Patients";
import DiagnosisHistoryChart from "./DiagnosisHistoryChart";
const Layout: React.FC = () => {
  const { patientData, selectedPatient, handlePatientSelect } = useConfigData();
  const [selectedPoint, setSelectedPoint] =
    useState<DiagnosisHistoryEntry | null>(null);

  return (
    <div className="layout">
      <Navbar />
      <div className="content">
        {/* Left Sidebar */}
        <aside className="left-aside">
          <Card className="full">
            <div className="flex items-center justify-between p-2">
              <h1 className="title">Patients</h1>
              <img src="./assets/search.svg" alt="search" />
            </div>
            {patientData?.map((patient) => {
              return (
                <div
                  className="patient-info flex items-center justify-between p-2"
                  key={patient.phone_number}
                  onClick={() => handlePatientSelect(patient)}
                >
                  <div className="flex gap-2 items-center">
                    <img
                      src={patient.profile_picture}
                      alt={patient.name}
                      className="patient-img"
                    />
                    <div className="patient-text">
                      <p className="patient-name">{patient.name}</p>
                      <p className="patient-role">{patient.gender}</p>
                    </div>
                  </div>
                  <img src="./assets/more_horizontal.svg" alt="more" />
                </div>
              );
            })}
          </Card>
        </aside>

        {/* Main Content */}
        <main className="main-content flex flex-col gap-4 h-full">
          {/* Top Row */}
          <div className="flex-none">
            <Card className="flex flex-col">
              <h1 className="title">Diagnosis History</h1>
              <div
                className="flex flex-col rounded-lg mt-2"
                style={{ background: "#F4F0FE" }}
              >
                <div className="flex gap-4 min-h-[250px]">
                  <DiagnosisHistoryChart
                    data={selectedPatient?.diagnosis_history || []}
                    setSelectedDiagnosis={(item: DiagnosisHistoryEntry) => {
                      setSelectedPoint(item);
                    }}
                  />
                  <div>
                    <div className="flex flex-col justify-start p-3 w-[180px]">
                      <h2 className="subTitle flex gap-2 items-center">
                        <span
                          className="inline-block w-3 h-3 rounded-full"
                          style={{ background: "#E66FD2" }}
                        ></span>
                        Systolic
                      </h2>
                      <h1 className="title">
                        {selectedPoint?.blood_pressure.systolic.value}
                      </h1>
                      <h1 className="normalText flex items-center gap-2">
                        {selectedPoint?.blood_pressure.systolic.levels.toLowerCase() ===
                        "normal" ? (
                          <span className="w-4 h-4 rounded-full bg-green-500"></span>
                        ) : selectedPoint?.blood_pressure.systolic.levels
                            .toLowerCase()
                            .includes("high") ? (
                          <img src="./assets/ArrowUp.svg" className="w-3" alt="High" />
                        ) : (
                          <img
                            src="./assets/ArrowDown.svg"
                            className="w-3"
                            alt="Low"
                          />
                        )}
                        {selectedPoint?.blood_pressure.systolic.levels}
                      </h1>
                      <hr className="border-t border-gray-300 my-2" />
                      <h2 className="subTitle flex gap-2 items-center">
                        <span
                          className="inline-block w-3 h-3 rounded-full"
                          style={{ background: "#8C6FE6" }}
                        ></span>
                        Diastolic
                      </h2>
                      <h1 className="title">
                        {selectedPoint?.blood_pressure.diastolic.value}
                      </h1>
                      <h1 className="normalText flex items-center gap-2">
                        {selectedPoint?.blood_pressure.diastolic.levels.toLowerCase() ===
                        "normal" ? (
                          <span className="w-3 h-3 rounded-full bg-green-500"></span>
                        ) : selectedPoint?.blood_pressure.diastolic.levels
                            .toLowerCase()
                            .includes("high") ? (
                          <img src="./assets/ArrowUp.svg" className="w-3" alt="High" />
                        ) : (
                          <img
                            src="./assets/ArrowDown.svg"
                            className="w-3"
                            alt="Low"
                          />
                        )}
                        {selectedPoint?.blood_pressure.diastolic.levels}
                      </h1>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex gap-2 mt-4">
                {selectedPoint &&
                  [
                    {
                      label: "Respiratory Rate",
                      value: selectedPoint.respiratory_rate.value,
                      levels: selectedPoint.respiratory_rate.levels,
                      color: "#22c55e",
                      icon: "./assets/respiratory rate.svg",
                      bg: "#E0F3FA",
                    },
                    {
                      label: "Temperature",
                      value: selectedPoint.temperature.value,
                      levels: selectedPoint.temperature.levels,
                      color: "#f59e0b",
                      icon: "./assets/temperature.svg",
                      bg: "#FFE6E9",
                    },
                    {
                      label: "Heart BPM",
                      value: selectedPoint.heart_rate.value,
                      levels: selectedPoint.heart_rate.levels,
                      color: "#a855f7",
                      icon: "./assets/HeartBPM.svg",
                      bg: "#FFE6F1",
                    },
                  ].map((vital, idx) => (
                    <div
                      key={idx}
                      className="flex-1 flex-col gap-2 justify-center items-center p-3 rounded-lg"
                      style={{ background: vital.bg || "#fff" }}
                    >
                      {vital.icon && (
                        <img
                          src={vital.icon}
                          className="w-10 h-auto"
                          alt={vital.label}
                        />
                      )}
                      <h1 className="subTitle">{vital.label}</h1>
                      <p className="title">{vital.value}</p>
                      <h1 className="normalText flex items-center gap-2">
                        {vital.levels.toLowerCase() === "normal" ? (
                          <span className="w-3 h-3 rounded-full bg-green-500"></span>
                        ) : vital.levels.toLowerCase().includes("high") ? (
                          <img src="./assets/ArrowUp.svg" className="w-3" alt="High" />
                        ) : (
                          <img
                            src="./assets/ArrowDown.svg"
                            className="w-3"
                            alt="Low"
                          />
                        )}
                        {vital.levels}
                      </h1>
                    </div>
                  ))}
              </div>
            </Card>
          </div>

          {/* Bottom Row */}
          <div className="flex-1 min-h-0">
            <Card className="flex flex-col h-full">
              <h1 className="title mb-2">Diagnostic List</h1>
              <div className="overflow-y-auto flex-1 min-h-0">
                <table className="min-w-full">
                  <thead>
                    <tr className="bg-gray-100 rounded-xl">
                      <th className="text-left px-4 py-2 font-semibold text-gray-700">
                        Problem/Diagnosis
                      </th>
                      <th className="text-left px-4 py-2 font-semibold text-gray-700">
                        Description
                      </th>
                      <th className="text-left px-4 py-2 font-semibold text-gray-700">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedPatient?.diagnostic_list.map((item, index) => (
                      <tr
                        key={index}
                        className="border-t border-gray-200 hover:bg-gray-50"
                      >
                        <td className="px-4 py-2 normalText">{item.name}</td>
                        <td className="px-4 py-2 normalText">
                          {item.description}
                        </td>
                        <td className="px-4 py-2 normalText">{item.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        </main>

        {/* Right Sidebar */}
        <aside className="right-aside">
          {/* Patient Profile */}
          <div className="top">
            <Card>
              <div className="patientProfile">
                <img src={selectedPatient?.profile_picture} alt="" />
                <p>{selectedPatient?.name}</p>
              </div>
              <div className="patientDetails">
                {[
                  {
                    label: "Date Of Birth",
                    value: selectedPatient?.date_of_birth,
                    icon: "./assets/calendar_today.svg",
                  },
                  {
                    label: "Gender",
                    value: selectedPatient?.gender,
                    icon:
                      selectedPatient?.gender === "Female"
                        ? "./assets/FemaleIcon.svg"
                        : "./assets/MaleIcon.svg",
                  },
                  {
                    label: "Contact Info",
                    value: selectedPatient?.phone_number,
                    icon: "./assets/PhoneIcon.svg",
                  },
                  {
                    label: "Emergency Contact",
                    value: selectedPatient?.emergency_contact,
                    icon: "./assets/PhoneIcon.svg",
                  },
                  {
                    label: "Insurance Provider",
                    value: selectedPatient?.insurance_type,
                    icon: "./assets/InsuranceIcon.svg",
                  },
                ].map((item, idx) => (
                  <div className="item" key={idx}>
                    <img src={item.icon} alt={item.label} />
                    <div>
                      <p>{item.label}</p>
                      <h2>{item.value}</h2>
                    </div>
                  </div>
                ))}

                <button>Show All Information</button>
              </div>
            </Card>
          </div>

          {/* Lab Results */}
          <div className="bottom">
            <Card>
              <h1 className="title">Lab Results</h1>
              <div className="results-list">
                {selectedPatient?.lab_results.length ? (
                  selectedPatient.lab_results.map((result) => (
                    <div
                      key={result}
                      className="flex justify-between items-center gap-2 p-2 hover:bg-gray-200"
                    >
                      <p className="normalText">{result}</p>
                      <img src="./assets/downloadIcon.svg" alt="" />
                    </div>
                  ))
                ) : (
                  <p className="normalText">No lab results available</p>
                )}
              </div>
            </Card>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Layout;
