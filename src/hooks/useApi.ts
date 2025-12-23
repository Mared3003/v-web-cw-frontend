
import { useState, useCallback } from 'react';
import { ApiError, ApiResponse } from '../api';

interface UseApiState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

export function useApi<T>() {
  const [state, setState] = useState<UseApiState<T>>({
    data: null,
    loading: false,
    error: null,
  });

  const execute = useCallback(
    async (apiCall: () => Promise<ApiResponse<T>>) => {
      setState({ data: null, loading: true, error: null });

      try {
        const response = await apiCall();
        
        if (response.success) {
          setState({ data: response.data || null, loading: false, error: null });
        } else {
          setState({ 
            data: null, 
            loading: false, 
            error: response.error || 'Request failed' 
          });
        }
      } catch (error) {
        const errorMessage = error instanceof ApiError 
          ? error.message 
          : 'Network error occurred';
          
        setState({ data: null, loading: false, error: errorMessage });
      }
    },
    []
  );

  const reset = useCallback(() => {
    setState({ data: null, loading: false, error: null });
  }, []);

  return {
    ...state,
    execute,
    reset,
  };
}
