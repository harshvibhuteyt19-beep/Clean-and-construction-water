import { useState } from "react";
import { CtaFooter } from "./components/CtaFooter";
import { EnterpriseScale } from "./components/EnterpriseScale";
import { HeroSection } from "./components/HeroSection";
import {
  FillingStationsModal,
  LabReportModal,
  OrderQuoteModal,
  PartnerModal,
} from "./components/InteractiveModals";
import { Navbar } from "./components/Navbar";
import { PartnerGrid } from "./components/PartnerGrid";
import { ProvenanceSection } from "./components/ProvenanceSection";
import { QualityAuthenticity } from "./components/QualityAuthenticity";
import { QuotationEstimator } from "./components/QuotationEstimator";
import { SourcingArchitecture } from "./components/SourcingArchitecture";
import {
  COMMERCIAL_APPLICATIONS,
  DELIVERY_ZONES,
  VOLUME_OPTIONS,
} from "./data/traceWaterData";

export function App() {
  const [standardId, setStandardId] = useState("stp");
  const [application, setApplication] = useState(COMMERCIAL_APPLICATIONS[0]);
  const [volumeKl, setVolumeKl] = useState(VOLUME_OPTIONS[1].kl);
  const [zoneId, setZoneId] = useState(DELIVERY_ZONES[0].id);

  const [orderModalData, setOrderModalData] = useState(null);
  const [partnerModalRole, setPartnerModalRole] = useState(null);
  const [stationsModalOpen, setStationsModalOpen] = useState(false);
  const [labModalOpen, setLabModalOpen] = useState(false);

  const handleSelectVertical = (preferredStandard) => {
    if (preferredStandard) {
      setStandardId(preferredStandard);
    }
    const quoteSection = document.getElementById("quote");
    if (quoteSection) {
      quoteSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7FAFA] text-[#0D2C37]">
      <Navbar onOpenOrder={(data) => setOrderModalData(data || {})} />

      <main className="flex-1">
        <HeroSection
          onOpenOrder={(data) => setOrderModalData(data || {})}
          onOpenPartner={(role) =>
            setPartnerModalRole(role || "STP & Plant Operators")
          }
        />

        <SourcingArchitecture
          onSelectVertical={handleSelectVertical}
          onOpenStations={() => setStationsModalOpen(true)}
        />

        <ProvenanceSection />

        <QuotationEstimator
          standardId={standardId}
          setStandardId={setStandardId}
          application={application}
          setApplication={setApplication}
          volumeKl={volumeKl}
          setVolumeKl={setVolumeKl}
          zoneId={zoneId}
          setZoneId={setZoneId}
          onRequestQuote={(quoteSummary) => setOrderModalData(quoteSummary)}
        />

        <EnterpriseScale
          onOpenOrder={(data) => setOrderModalData(data || {})}
        />

        <QualityAuthenticity onOpenLabReport={() => setLabModalOpen(true)} />

        <PartnerGrid onOpenPartner={(role) => setPartnerModalRole(role)} />
      </main>

      <CtaFooter
        onOpenOrder={(data) => setOrderModalData(data || {})}
        onOpenPartner={(role) => setPartnerModalRole(role)}
        onOpenStations={() => setStationsModalOpen(true)}
        onOpenLabReport={() => setLabModalOpen(true)}
      />

      {orderModalData !== null && (
        <OrderQuoteModal
          initialData={orderModalData}
          onClose={() => setOrderModalData(null)}
        />
      )}

      {partnerModalRole !== null && (
        <PartnerModal
          initialRole={partnerModalRole}
          onClose={() => setPartnerModalRole(null)}
        />
      )}

      {stationsModalOpen && (
        <FillingStationsModal
          onClose={() => setStationsModalOpen(false)}
          onOrderFromStation={(zoneName) => {
            setStationsModalOpen(false);
            setOrderModalData({ zone: zoneName });
          }}
        />
      )}

      {labModalOpen && (
        <LabReportModal onClose={() => setLabModalOpen(false)} />
      )}
    </div>
  );
}

export default App;
