import MainLayout from "../templates/MainLayout";
import UniversityGrid from "../organisms/UniversityGrid";
import CtaBanner from "../organisms/CtaBanner";

const University = () => (
  <MainLayout>
    <UniversityGrid />
    <CtaBanner
      title="Not sure which university fits you?"
      subtitle="Share your grades and goals — we'll shortlist the right options for you."
    />
  </MainLayout>
);

export default University;
