export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
  ) {
    super(message);
  }
}

type Unwrappable<T> = {
  unwrap: () => Promise<T>;
  unsubscribe?: () => void;
};

export async function unwrapRequest<T>(request: Unwrappable<T>): Promise<T> {
  try {
    return await request.unwrap();
  } catch (error) {
    const value = error as { status?: number | string; data?: { error?: unknown; message?: unknown } };
    const status = typeof value?.status === 'number' ? value.status : 0;
    const message = value?.data?.error || value?.data?.message;
    if (status === 401 && typeof window !== 'undefined') window.location.replace('/admin/login');
    throw new ApiError(
      typeof message === 'string' && message
        ? message
        : status >= 500
          ? 'The request could not be completed. Please try again later.'
          : status
            ? `Request failed (${status})`
            : 'Unable to reach the portfolio server.',
      status,
    );
  } finally {
    request.unsubscribe?.();
  }
}

export function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Could not read the selected file.'));
    reader.readAsDataURL(file);
  });
}
