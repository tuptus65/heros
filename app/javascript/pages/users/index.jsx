import { Head, Link, router, usePage } from '@inertiajs/react'
import { HiCheck } from 'react-icons/hi2';
import { LiaEdit, LiaEye, LiaTrashAlt } from 'react-icons/lia';
import Pagy from '~/components/Pagy';
import Table from '~/components/Table';
import TableHead from '~/components/TableHead';
import TableRow from '~/components/TableRow';
import useI18n from '~/hooks/useI18n';
import AdminLayout from '~/layouts/AdminLayout';
import { edit_user_path, user_path } from '~/routes';

function Index({ users }) {
  const { t, h } = useI18n();

  const toDate = (date) => new Date(date).toLocaleString();

  const handleDelete = (id) => {
    if (window.confirm(t('common.Are_you_sure'))) {
      router.delete(user_path(id), {preserveScroll: true})
    }
  }

  return (
    <>
      <Head title={t('users.index.title')} />
      <div className="mx-auto md:w-2/3 w-full px-8 pt-8">
        <div className="flex justify-between items-center">
          <h1 className="font-bold text-4xl">{t('users.index.title')}</h1>
          {/* <div className='flex justify-end'>
            <Link
              href={new_user_path()}
              className="rounded-lg py-3 px-5 bg-blue-600 text-white block font-medium"
            >
              {t('users.index.new_user')}
            </Link>
          </div> */}
        </div>

        <div className="min-w-full mt-4">
          <Table>
            <TableHead>
              <tr className='bg-primary-700'>
                <th className='px-6 py-3 text-left'>{h('user', 'name')}</th>
                <th className='px-6 py-3 text-left'>{h('user', 'email')}</th>
                <th className='px-6 py-3 text-left'>{h('user', 'confirmed_at')}</th>
                <th className='px-6 py-3 text-left'>{h('user', 'is_admin')}</th>
                <th></th>
              </tr>
            </TableHead>
            <tbody>
            {users.map((user) => (
              <TableRow key={user.id}>
                <td className='px-6 py-3 text-left'>{user.name}</td>
                <td className='px-6 py-3 text-left'>{user.email}</td>
                <td className='px-6 py-3 text-left'>{user.confirmed_at ? toDate(user.confirmed_at) : ''}</td>
                <td className='px-6 py-3 text-left'>
                  {user.is_admin && (
                    <span className='inline-flex items-center text-green-600 dark: text-green-400' aria-label='Tak'>
                      <HiCheck className="h-5 w-5" aria-hidden="true" />
                    </span>
                  )}
                </td>
                <td className='px-6 py-3 text-left'>
                  <div className='flex gap-2'>
                    <Link
                      href={user_path(user.id)}
                      className='text-lg text-green-500 hover:text-green-700'
                    >
                      <LiaEye />
                    </Link>
                    <Link
                      href={edit_user_path(user.id)}
                      className='text-lg text-blue-500 hover:text-blue-700'
                    >
                      <LiaEdit />  
                    </Link>
                    <button
                      onClick={() => handleDelete(user.id)}
                      className='text-lg text-red-500 hover:text-red-700'
                    >
                      <LiaTrashAlt />
                    </button>
                  </div>
                </td>
              </TableRow>
            ))}
            </tbody>
          </Table>
          <Pagy />
        </div>
      </div>
    </>
  )
}

Index.layout = (page) => <AdminLayout>{page}</AdminLayout>;

export default Index;