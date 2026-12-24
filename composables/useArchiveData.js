import { useRoute } from "#app";
import { archiveData } from "~/data/archive";
import { useBase } from "~/composables/useBase";

// Content of the archived edition whose shared page is being shown.
export async function useArchiveData() {
  const year = useRoute().meta.archiveYear;
  const { default: data } = await archiveData[year]();
  return { year, data };
}

export function archiveImage(file) {
  return useBase(`images/archive/${file}`);
}
