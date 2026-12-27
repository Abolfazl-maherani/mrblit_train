import { trainApiInstance } from "@/plugins/axios";
import type { GetAvailableTrainsPayload, GetAvailableTrainsResponse } from "@/services/train/train.type";

export function getAvailableTrains(
    payload: GetAvailableTrainsPayload,
    options?: { signal?: AbortSignal },
) {
    return trainApiInstance.get<GetAvailableTrainsResponse>('/GetAvailable/v2', {
        params: payload,
        signal: options?.signal,
    })
}
