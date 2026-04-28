import { getKabkoById } from '../../../lib/api';
import KabkoForm from '../../../components/KabkoForm';

export default async function EditKabkoPage({ searchParams }) {
  const { id } = await searchParams;
  const data = await getKabkoById(id);

  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Edit Kabko</h2>
        <p className="text-sm text-slate-600">
          Ubah data kabupaten/kota yang sudah ada.
        </p>
      </div>

      <KabkoForm initialData={data} isEdit={true} />
    </section>
  );
}
