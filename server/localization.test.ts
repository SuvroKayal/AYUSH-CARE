import { describe, expect, it } from "vitest";
import { appointmentText, appointmentTypeCatalog, continuityText, downstreamText, facilityText, globalPatientNotificationText, hospitalServiceCatalog, instructionCatalog, languageLocale, localizeAppointmentType, localizeBookingDate, localizeDate, localizeDepartment, localizeFacility, localizeInstruction, localizePatientOption, localizeService, localizeSpecialty, localizeTest, localizeTime, patientQuestionTitle, patientText, searchDepartments, statusText, supportedPatientLanguages, testCatalog } from "../shared/localization";

describe("patient localization", () => {
  it("exposes all required Indian language options", () => {
    expect(supportedPatientLanguages).toEqual(["English", "Hindi", "Bengali", "Tamil", "Telugu"]);
  });

  it("localizes the question, option, and control for Bengali", () => {
    expect(patientQuestionTitle("complaint", "Bengali", "What brings you in today?")).not.toBe("What brings you in today?");
    expect(localizePatientOption("Stomach pain", "Bengali")).toBe("পেট ব্যথা");
    expect(patientText("Bengali", "nextQuestion")).toBe("পরের প্রশ্ন");
  });

  it("keeps unknown clinical copy explicit instead of inventing a translation", () => {
    expect(patientQuestionTitle("unknown-field", "Tamil", "Needs clinician review")).toBe("Needs clinician review");
    expect(localizePatientOption("New value", "Telugu")).toBe("New value");
  });
});


describe("native-language appointment localization", () => {
  it("returns a non-English department label for each supported Indian language", () => {
    expect(localizeDepartment("generalMedicine", "English")).toBe("General Medicine");
    expect(localizeDepartment("generalMedicine", "Hindi")).toBe("सामान्य चिकित्सा");
    expect(localizeDepartment("generalMedicine", "Bengali")).toBe("সাধারণ চিকিৎসা");
    expect(localizeDepartment("generalMedicine", "Tamil")).toBe("பொது மருத்துவம்");
    expect(localizeDepartment("generalMedicine", "Telugu")).toBe("సాధారణ వైద్యం");
  });

  it("searches departments through a localized label and preserves the stable department ID", () => {
    const matches = searchDepartments("হৃদরোগ", "Bengali");
    expect(matches.some(item => item.id === "cardiology")).toBe(true);
    expect(localizeDepartment("cardiology", "Bengali")).toBe("হৃদরোগ বিভাগ");
  });

  it("localizes doctor specialties, test names, calendar values, and appointment copy", () => {
    expect(localizeSpecialty("cardiology", "Bengali")).toBe("হৃদরোগ বিশেষজ্ঞ");
    expect(localizeTest("cbc", "Tamil")).toBe("முழுமையான இரத்தப் பரிசோதனை");
    expect(localizeDate("30 Aug 2026", "Hindi")).not.toBe("30 Aug 2026");
    expect(localizeTime("10:30 AM", "Telugu")).toBeTruthy();
    expect(appointmentText("Bengali", "confirm")).toBe("অ্যাপয়েন্টমেন্ট নিশ্চিত করুন");
  });

  it("keeps voice recognition and UI on the same selected locale", () => {
    expect(languageLocale("English")).toBe("en-IN");
    expect(languageLocale("Bengali")).toBe("bn-IN");
    expect(languageLocale("Tamil")).toBe("ta-IN");
  });
});


describe("localization domain coverage and safety", () => {
  it("keeps every appointment, service, instruction, and test catalog entry complete", () => {
    const catalogs = [appointmentTypeCatalog, hospitalServiceCatalog, instructionCatalog, testCatalog];
    for (const catalog of catalogs) {
      for (const labels of Object.values(catalog)) {
        for (const language of supportedPatientLanguages) expect(labels[language].trim().length).toBeGreaterThan(0);
      }
    }
  });

  it("resolves common local and English aliases to stable department IDs", () => {
    expect(searchDepartments("heart", "English").some(item => item.id === "cardiology")).toBe(true);
    expect(searchDepartments("दिल", "Hindi").some(item => item.id === "cardiology")).toBe(true);
    expect(searchDepartments("எலும்பு", "Tamil").some(item => item.id === "orthopaedics")).toBe(true);
    expect(searchDepartments("not-a-department", "Telugu")).toEqual([]);
  });

  it("keeps facility, service, instruction, and continuity copy in the selected language", () => {
    expect(facilityText("Telugu")).toBe("కేంద్రం");
    expect(localizeFacility("Bharat Ayurveda Institute", "Hindi")).toBe("भारत आयुर्वेद संस्थान");
    expect(localizeAppointmentType("firstVisit", "Bengali")).toBe("প্রথম ভিজিট");
    expect(localizeService("opd", "Tamil")).toBe("வெளிநோயாளர் பிரிவு");
    expect(localizeInstruction("bringDocuments", "Telugu")).toBe("మునుపటి వైద్య పత్రాలను తీసుకురండి");
    expect(continuityText("Tamil", "consentChoice")).not.toContain("Choose");
  });

  it("keeps long Indic labels explicit for readable, overflow-safe rendering", () => {
    expect(localizeInstruction("fasting", "Bengali").length).toBeGreaterThan(12);
    expect(localizeInstruction("fasting", "Tamil").length).toBeGreaterThan(12);
    expect(localizeInstruction("fasting", "Telugu").length).toBeGreaterThan(12);
  });
});


describe("patient-facing quality states", () => {
  it("localizes confirmation, empty, unavailable, and help states in every language", () => {
    for (const language of supportedPatientLanguages) {
      expect(appointmentText(language, "confirmationMessage").trim().length).toBeGreaterThan(8);
      expect(appointmentText(language, "empty").trim().length).toBeGreaterThan(8);
      expect(appointmentText(language, "notAvailable").trim().length).toBeGreaterThan(2);
      expect(appointmentText(language, "help").trim().length).toBeGreaterThan(8);
    }
    expect(appointmentText("Bengali", "confirmationMessage")).not.toContain("Your appointment");
  });

  it("keeps accessibility-facing labels present, text-only, and bounded for touch layouts", () => {
    for (const language of supportedPatientLanguages) {
      const labels = [facilityText(language), localizeFacility("Bharat Ayurveda Institute", language), localizeBookingDate("2026-08-30", language), statusText(language, "caseDraft")];
      for (const label of labels) {
        expect(label.trim().length).toBeGreaterThan(0);
        expect(label).not.toMatch(/[<>]/);
        expect(label.length).toBeLessThan(160);
      }
    }
  });
});


describe("invalid and recovery states", () => {
  it("localizes invalid token, upload error, and unavailable recovery guidance", () => {
    for (const language of supportedPatientLanguages) {
      expect(downstreamText(language, "invalidToken").trim().length).toBeGreaterThan(10);
      expect(downstreamText(language, "uploadError").trim().length).toBeGreaterThan(10);
      expect(downstreamText(language, "unavailable").trim().length).toBeGreaterThan(5);
    }
    expect(downstreamText("Tamil", "invalidToken")).not.toContain("token is not available");
  });
});


describe("global patient notifications", () => {
  it("localizes kiosk expiry and reset copy for every supported language", () => {
    for (const language of supportedPatientLanguages) {
      expect(globalPatientNotificationText(language, "kioskExpired").trim().length).toBeGreaterThan(20);
      expect(globalPatientNotificationText(language, "resetComplete").trim().length).toBeGreaterThan(8);
    }
    expect(globalPatientNotificationText("Bengali", "kioskExpired")).not.toContain("This kiosk session");
  });
});
