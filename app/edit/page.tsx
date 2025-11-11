import { editTask } from '../actions/tasks';
import FormTasks, { FormTasksType } from '@/components/FormTasks';

async function handleEditSubmit(data: FormTasksType, id?: string, status?: 'pendente' | 'concluída') {
  'use server';

  await editTask({
    id: id ? parseInt(id) : 0,
    title: data.title,
    description: data.description || '',
    status: status || 'pendente',
  });
}

export default async function EditPage({
  searchParams,
}: {
  searchParams: { id?: string; title?: string; description?: string; status?: 'pendente' | 'concluída' };
}) {
  const { id, title, description, status } = searchParams;

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-4">✏️ Editar Tarefa</h1>

      <FormTasks
        defaultValues={{
          id: id ? parseInt(id) : undefined,
          title: title || '',
          description: description || '',
        }}
        onSubmit={async (data) => {
          'use server';
          await handleEditSubmit(data, id, status);
        }}
      />
    </main>
  );
}
