import { ScrollContext } from "@/app/components/Contexts/ScrollContexts";
import { useContext } from "react";

export const useScrollProvider = () => useContext(ScrollContext);