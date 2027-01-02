import { Head, Link, usePage } from '@inertiajs/react'
import { HiCheck } from 'react-icons/hi2';
import PrimaryButton from '~/components/PrimaryButton';
import RedButton from '~/components/RedButton';
import SecondaryButton from '~/components/SecondaryButton';
import useI18n from '~/hooks/useI18n';
import AdminLayout from '~/layouts/AdminLayout';
import { edit_user_path, user_path, users_path } from '~/routes';

function Show({ user }) {
  const { t, h } = useI18n();

  return (
    <>
      <Head title={`User ${user.name}`} />

      <div className="mx-auto md:w-2/3 w-full px-8 pt-8">
        <div className="mx-auto">
          <h1 className="font-bold text-4xl">User #{user.name}</h1>

          <div className='flex flex-col gap-2 w-fit mb-4 mt-4 rounded-md border-2 border-primary-700 px-4 py-4'>
            <div>
              <span className='font-bold'>{h('user','name')}:</span> {user.name}
            </div>  
            <div>
              <span className='font-bold'>{h('user','email')}:</span> {user.email}
            </div>  
            <div>
              <span className='font-bold'>{h('user','confirmed_at')}:</span> {user.confirmed_at ? new Date(user.confirmed_at).toLocaleString() : ''}
            </div>  
            <div>
              <span className='font-bold'>{h('user','is_admin')}:</span>
                {user.is_admin && (
                  <span className='inline-flex items-center text-green-600 dark: text-green-400' aria-label='Tak'>
                    <HiCheck className="h-5 w-5" aria-hidden="true" />
                  </span>
                )}
            </div>  
          </div>
          <div className='flex justify-start gap-4'>
            <PrimaryButton
              as={Link}
              href={edit_user_path(user.id)}
            >
              {t('common.Edit')}
            </PrimaryButton>
            <SecondaryButton
              as={Link}
              href={users_path()}
            >
              {t('common.List')}              
            </SecondaryButton>
            <RedButton
              as={Link}
              method="delete"
              href={user_path(user.id)}
            >
              {t('common.Destroy')}
            </RedButton>  
          </div>
        </div>
      </div>
    </>
  )
}

Show.layout = (page) => <AdminLayout>{page}</AdminLayout>;
export default Show;