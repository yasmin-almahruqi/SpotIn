import { Container, Row, Col, Card, CardBody } from 'reactstrap';

// TODO before the final submission: replace the student names, and keep this page identical
// to the "AI Usage" and "References" sections of the Project Report.
const developers = [
  { name: '[Student name 1]', role: 'Frontend and Redux', modules: 'React screens, Redux store, tests' },
  { name: '[Student name 2]', role: 'Backend and Database', modules: 'Express API, MongoDB, Docker' },
];

const references = [
  'React, React Router, Redux Toolkit, Reactstrap, Formik, Yup, Express and MongoDB documentation',
  'Figma (UI/UX prototype)',
];

const aiTools = [
  'Claude (Anthropic): prototype design, use-case drafting and a first version of the React screens. Each member lists their own use in the Project Report.',
];

export default function About() {
  return (
    <Container className="py-4 d-flex flex-column gap-3">
      <div>
        <h1>About the Developers</h1>
        <p className="text-muted mb-0">CSSE4103 - Full Stack Web Development - Fall 2026</p>
      </div>
      <Row className="g-3">
        {developers.map((d, i) => (
          <Col md="6" key={d.name}>
            <Card className="h-100">
              <CardBody>
                <div className="small text-muted">Developer {i + 1}</div>
                <div className="fs-5 fw-bold">{d.name}</div>
                <div>Role: {d.role}</div>
                <div className="small text-muted">Modules: {d.modules}</div>
              </CardBody>
            </Card>
          </Col>
        ))}
      </Row>
      <Card><CardBody>
        <h2 className="h5">External references</h2>
        {references.map((r) => <div key={r}>• {r}</div>)}
      </CardBody></Card>
      <Card><CardBody>
        <h2 className="h5">AI tools used</h2>
        {aiTools.map((t) => <div key={t}>• {t}</div>)}
      </CardBody></Card>
    </Container>
  );
}
