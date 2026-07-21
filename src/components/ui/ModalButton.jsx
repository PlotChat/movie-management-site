import { useState } from "react";
import Button from "./Button";
import Modal from "./Modal";
import { cn } from "../../utils/cn";
import { IoWarningOutline } from "react-icons/io5";
import Badge from "./Badge";

const ModalButton = ({
	isLoading,
	buttonClasses,
	buttonVariant,
	buttonProps,
	buttonDisabled,
	modalClasses,
	modalTitle,
	buttonLabel,
	children,
}) => {
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [formError, setFormError] = useState(null);

	const handleClose = () => {
		if (isLoading) return;
		setIsModalOpen(false);
		setFormError(null);
	};

	return (
		<>
			<Button
				disabled={buttonDisabled}
				className={cn(buttonClasses)}
				onClick={() => setIsModalOpen(true)}
				variant={buttonVariant}
				{...buttonProps}
			>
				{buttonLabel}
			</Button>
			<Modal
				className={cn(modalClasses)}
				title={modalTitle}
				isOpen={isModalOpen}
				onClose={handleClose}
			>
				{formError && (
					<Badge
						variant={"warning"}
					>
						<IoWarningOutline className="-mb-0.5"></IoWarningOutline>
						{formError}
					</Badge>
				)}

				{/* Enables children to be able to close the parent */}
				{typeof children === "function"
					? children({ close: handleClose })
					: children}
			</Modal>
		</>
	);
};

export default ModalButton;
