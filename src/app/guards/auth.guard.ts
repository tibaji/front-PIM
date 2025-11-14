import { inject } from '@angular/core';
import { CanActivateFn, Router, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { KeycloakService } from 'keycloak-angular';

export const authGuard: CanActivateFn = async (
  route: ActivatedRouteSnapshot,
  state: RouterStateSnapshot
): Promise<boolean> => {
  const keycloakService = inject(KeycloakService);
  const router = inject(Router);

  const isLoggedIn = await keycloakService.isLoggedIn();

  if (isLoggedIn) {
    const requiredRole = route.data['role'];
    
    if (requiredRole) {
      const userRoles = keycloakService.getUserRoles();
      
      if (!userRoles.includes(requiredRole)) {
        router.navigate(['/']);
        return false;
      }
    }
    
    return true;
  }

  await keycloakService.login({
    redirectUri: window.location.origin + state.url
  });
  
  return false;
};
