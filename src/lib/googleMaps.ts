let isLoading = false;
let isLoaded = false;

export const loadGoogleMapsScript = () => {
    return new Promise<void>((resolve, reject) => {
        if (window.google) {
            isLoaded = true;
            resolve();
            return;
        }

        if (isLoading) {
            const checkIfLoaded = setInterval(() => {
                if (window.google) {
                    isLoaded = true;
                    clearInterval(checkIfLoaded);
                    resolve();
                }
            }, 100);
            return;
        }

        isLoading = true;
        const script = document.createElement('script');
        script.src = `https://maps.googleapis.com/maps/api/js?key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}&libraries=places`;
        script.async = true;
        script.defer = true;

        script.onload = () => {
            isLoaded = true;
            isLoading = false;
            resolve();
        };

        script.onerror = (error) => {
            isLoading = false;
            reject(error);
        };

        document.head.appendChild(script);
    });
};

export const isGoogleMapsLoaded = () => isLoaded;