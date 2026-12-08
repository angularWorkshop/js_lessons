'use strict';

export function getAccessState(age, hasPaidAccess, completedIntro) {
  const isOldEnough = age >= 18;

  const hasAccessPayment = hasPaidAccess === true;

  const introCompleted = completedIntro === true;

  const canOpenWorkshop = isOldEnough && hasAccessPayment && introCompleted;

  return {
    isOldEnough,
    hasAccessPayment,
    introCompleted,
    canOpenWorkshop,
    message: canOpenWorkshop ? 'Access granted' : 'Access denied',
  };
}
