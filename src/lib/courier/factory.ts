import { CourierProvider } from "./interfaces/CourierProvider";
import { SteadfastProvider } from "./providers/steadfast";
import { PathaoProvider } from "./providers/pathao";
import { RedxProvider } from "./providers/redx";
import { isFeatureEnabled } from "../../app/utils/featureFlags";
import ApiError from "../../app/errors/ApiError";

export type CourierName = "steadfast" | "pathao" | "redx";

const providerMap: Record<CourierName, () => CourierProvider> = {
  steadfast: () => new SteadfastProvider(),
  pathao: () => new PathaoProvider(),
  redx: () => new RedxProvider(),
};

const featureFlagMap: Record<CourierName, "steadfastCourier" | "pathaoCourier" | "redxCourier"> = {
  steadfast: "steadfastCourier",
  pathao: "pathaoCourier",
  redx: "redxCourier",
};

export function getCourierProvider(name: CourierName): CourierProvider {
  const flag = featureFlagMap[name];
  if (!isFeatureEnabled(flag)) {
    throw new ApiError(400, `Courier '${name}' is not enabled on this store.`);
  }

  const factory = providerMap[name];
  if (!factory) {
    throw new ApiError(400, `Unknown courier provider: ${name}`);
  }

  return factory();
}

export function getEnabledCouriers(): CourierName[] {
  return (Object.keys(featureFlagMap) as CourierName[]).filter((name) =>
    isFeatureEnabled(featureFlagMap[name])
  );
}
