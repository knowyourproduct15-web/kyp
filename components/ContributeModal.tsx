"use client";

import Modal from "./Modal";

interface ContributeModalProps {
  open: boolean;
  onClose: () => void;
}

export default function ContributeModal({ open, onClose }: ContributeModalProps) {
  return (
    <Modal open={open} onClose={onClose}>
      <h3>Contribute a Brand</h3>
      <p>Please use this Google Form to submit:</p>
      <a
        href="https://forms.gle/HebmpxmPbeR8iyQj8"
        target="_blank"
        rel="noopener noreferrer"
        className="btn"
      >
        Open Form
      </a>
    </Modal>
  );
}
