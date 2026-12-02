import { useState } from "react";
import RuneForm from "../../components/forms/RuneForm";
import RunesTable from "../../components/tables/RunesTable";
import { getRuneById } from "../../services/RuneService";
import AdminButtonGold from "../../components/buttons/AdminButtonGold";

export default function RunesManagement() {
  const [showForm, setShowForm] = useState(false);
  const [formSession, setFormSession] = useState(0);
  const [runeToEdit, setRuneToEdit] = useState(null);
  const [refreshTable, setRefreshTable] = useState(false);

  async function handleEdit(id) {
    const response = await getRuneById(id);

    if (response.success) {
      setFormSession((value) => value + 1);
      setRuneToEdit({
        ...response.rune,
        interpretations: response.interpretations,
      });

      setShowForm(true);
    }
  }

  function handleSuccess() {
    setShowForm(false);
    setRuneToEdit(null);
    setRefreshTable((value) => !value);
  }

  function handleCancel() {
    setShowForm(false);
    setRuneToEdit(null);
  }

  return (
    <main className="min-h-screen bg-[#070F24] text-white">
      <section className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="font-serif text-4xl text-[#EFBB6F]">
              Gestion des runes
            </h1>

            <p className="mt-3 text-white/60">
              Ajoutez, modifiez ou supprimez les runes.
            </p>
          </div>

          <AdminButtonGold
            text="Ajouter une rune"
            onClick={() => {
              setFormSession((value) => value + 1);
              setRuneToEdit(null);
              setShowForm(true);
            }}
          />
        </div>

        {showForm && (
          <div className="mt-8">
            <RuneForm
              key={formSession}
              runeToEdit={runeToEdit}
              onSuccess={handleSuccess}
              onCancel={handleCancel}
            />
          </div>
        )}

        <RunesTable onEdit={handleEdit} refreshTable={refreshTable} />
      </section>
    </main>
  );
}
