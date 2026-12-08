import { Container } from "@/components/Container/Container";
import { Form } from "@/components/Form/Form";
import { Section } from "@/components/Section/Section";

export function App() {
  return (
    <Section>
      <Container>
        <Form />
        {/* Loader, Text, PhotosGallery, Modal */}
      </Container>
    </Section>
  );
}
