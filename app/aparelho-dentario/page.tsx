import PaginaTratamento, { metadataTratamento } from '@/components/tratamento/PaginaTratamento';
import { aparelhoDentario as tratamento } from '@/content/tratamentos/aparelho-dentario';

export const metadata = metadataTratamento(tratamento);

export default function Page() {
  return <PaginaTratamento t={tratamento} />;
}
