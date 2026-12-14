"use client";

import { useEffect } from "react";
import { getBaseCurrencyAction } from "@/actions/currency";

// TODO (кроки 2–4): запиши отриману валюту в контекст через setBaseCurrency,
// визначай її тільки під час першого візиту (if (!hasHydrated || baseCurrency)
// return;), а якщо користувач не дозволив геолокацію, запиши "USD" (див. ТЗ)

export function GeolocationChecker() {
  useEffect(() => {
    const options = {
      enableHighAccuracy: true,
      timeout: 5000,
      maximumAge: 0,
    };

    const success = async ({ coords }: GeolocationPosition) => {
      const currency = await getBaseCurrencyAction(
        coords.latitude,
        coords.longitude,
      );
      return currency;
    };

    const error = () => {};

    navigator.geolocation.getCurrentPosition(success, error, options);
  }, []);

  return null;
}
