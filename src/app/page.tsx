import Header from "@/components/Header";
import { Container, Row, Col, Button } from "react-bootstrap";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Container className="mt-5">
          <Row className="justify-content-center text-center">
            <Col md={8}>
              <h1 className="display-4">Welcome to Your Reading Nook</h1>
              <p className="lead">
                This is your personal space to keep track of your reading journey.
                Add books you've read, what you're currently reading, and what you want to read next.
              </p>
              <Button variant="primary" href="/bookshelf" size="lg">
                Go to My Bookshelf
              </Button>
            </Col>
          </Row>
        </Container>
      </main>
    </>
  );
}