import { useRouter } from 'expo-router';

export function useWelcomeViewModel() {
  const router = useRouter();

  const handleDomesticHelper = () => {
    // Navigate to login screen (to be built later)
    router.push('/login');
  };

  const handleHomeowner = () => {
    // Navigate to login screen (to be built later)
    router.push('/login');
  };

  const handleSignIn = () => {
    router.push('/login');
  };

  return {
    handleDomesticHelper,
    handleHomeowner,
    handleSignIn,
  };
}