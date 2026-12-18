import { Modal, ModalHeader, ModalBody, ModalFooter, Button } from 'reactstrap';

// Small popup that asks "are you sure?" before a delete or cancel.
export default function ConfirmModal({ title, yesLabel, onYes, onNo }) {
  return (
    <Modal isOpen centered toggle={onNo}>
      <ModalHeader toggle={onNo}>{title}</ModalHeader>
      <ModalBody className="text-muted">This cannot be undone.</ModalBody>
      <ModalFooter>
        <Button color="light" onClick={onNo}>No, keep it</Button>
        <Button color="danger" onClick={onYes}>{yesLabel}</Button>
      </ModalFooter>
    </Modal>
  );
}
