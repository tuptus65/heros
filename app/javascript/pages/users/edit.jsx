import { Head, Link, useForm } from '@inertiajs/react'
import Form from './form'
import useI18n from '~/hooks/useI18n'
import { AddMarkStep } from '@tiptap/pm/transform';
import AdminLayout from '~/layouts/AdminLayout';
import { user_path } from '~/routes';

function Edit({ user }) {
  const { t, h } = useI18n();

  const toDateTimeLocal = (value) => {
    if (!value) return '';

    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return '';

    const pad = (n) => String(n).padStart(2, '0');
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
  }

  const { data, setData, errors, put, processing } = useForm({
    user: {
      name: user.name,
      email: user.email,
      password: '',
      is_admin: user.is_admin,
      confirmed_at: toDateTimeLocal(user.confirmed_at)
    }
  });

  const submit = (e) => {
    e.preventDefault();
    put(user_path(user.id), {
      onFinish: () => {
        setData((prev) => ({
          ...prev,
          user: {
            ...prev.user,
            password: "",
          },
        }));
      },
    })
  } 
  return (
    <>
      <Head title={t('users.edit.title')} />

      <div className="mx-auto md:w-2/3 w-full px-8 pt-8">
        <h1 className="font-bold text-4xl">{t('users.edit.title')}</h1>

        <div className='max-w-md rounded-md border-1 border-promary-700 p-4 mt-4'>
          <Form
            data={data}
            setData={setData}
            processing={processing}
            errors={errors}
            submit={submit}
            submitText={t('common.Update')}
          />
        </div>

        <Link
          href={`/users/${user.id}`}
          className="ml-2 rounded-lg py-3 px-5 bg-gray-100 inline-block font-medium"
        >
          Show this user
        </Link>
        <Link
          href="/users"
          className="ml-2 rounded-lg py-3 px-5 bg-gray-100 inline-block font-medium"
        >
          Back to users
        </Link>
      </div>
    </>
  )
}

Edit.layout = (page) => <AdminLayout>{page}</AdminLayout>;
export default Edit;