import type {ComponentType} from "react";

export type RouteParams = Record<string, string>

export type RouteComponent = ComponentType<{
  params: RouteParams;
}>

export interface RouterProps{
  routes: Record<string, RouteComponent>
}