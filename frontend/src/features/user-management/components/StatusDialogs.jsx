import React from 'react';
import { AppConfirmDialog } from '../../../shared/components';

export const StatusDialogs = ({
  user,
  actionType,
  isOpen,
  onClose,
  onConfirm,
  isPending
}) => {
  if (!user) return null;

  const getDialogContent = () => {
    switch (actionType) {
      case 'suspend':
        return {
          title: 'Suspend User',
          content: `Are you sure you want to suspend ${user.name}? They will lose access to the platform until reactivated.`,
          confirmText: 'Suspend User',
          confirmColor: 'warning'
        };
      case 'activate':
        return {
          title: 'Activate User',
          content: `Are you sure you want to activate ${user.name}? They will regain access to the platform.`,
          confirmText: 'Activate User',
          confirmColor: 'success'
        };
      case 'delete':
        return {
          title: 'Delete User',
          content: `Are you sure you want to permanently delete ${user.name}? This action cannot be undone.`,
          confirmText: 'Delete User',
          confirmColor: 'error'
        };
      default:
        return { title: '', content: '', confirmText: '', confirmColor: 'primary' };
    }
  };

  const { title, content, confirmText, confirmColor } = getDialogContent();

  return (
    <AppConfirmDialog
      open={isOpen}
      title={title}
      content={content}
      confirmText={confirmText}
      confirmColor={confirmColor}
      onClose={onClose}
      onConfirm={() => onConfirm(user, actionType)}
      loading={isPending}
    />
  );
};
