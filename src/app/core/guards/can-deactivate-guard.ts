import { CanDeactivateFn } from '@angular/router';

export const canDeactivateGuard: CanDeactivateFn<any> = (
  component,
  currentRoute,
  currentState,
  nextState,
) => {
  return component.canDeactivate() || confirm('Unsaved changes, Do you want to exit?');
};
