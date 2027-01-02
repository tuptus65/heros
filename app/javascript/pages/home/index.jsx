import { Link, useForm, usePage } from "@inertiajs/react";
import FormField from "~/components/FormField";
import PrimaryButton from "~/components/PrimaryButton";
import SecondaryButton from "~/components/SecondaryButton";
import useI18n from "~/hooks/useI18n";
import AppLayout from "~/layouts/AppLayout";
import HomeLayout from "~/layouts/HomeLayout";
import { login_path, logout_path, new_registration_path } from "~/routes"

export default function Index() {
  const {t} = useI18n();
  const { name } = usePage().props;

  const { data, setData, post, processing, reset, errors } = useForm({
    name: "",
    password: ""
  });

  const submit = (e) => {
    e.preventDefault();
    post(login_path(), {
      onFinish: () => reset('password'),
    })
  };

  return (
    <>
      {name ? (
        <AppLayout>
          <div className="flex flex-1 flex-col justify-center items-center">
            <div className="w-full max-w-md mx-auto bg-gray-50 rounded-md shadow-md" >
                <div>
                </div>
            </div>
          </div>  
        </AppLayout>
      ) : (
        <HomeLayout>
          <div className="flex flex-1 flex-col justify-center items-center">
            <div className="w-full max-w-md mx-auto bg-gray-50 rounded-md shadow-md" >
              {errors?.base && (
                <div className="p-4 mt-4 mx-4 text-white rounded-md bg-red-600">
                  {errors.base}
                </div>
              )}
              <form onSubmit={submit} className="shadow-md p-6">
                <FormField 
                  type="text"
                  id="name"
                  name="name"
                  value={data.name}
                  label={t('session.new.name')}
                  className="mt-1 block w-full"
                  onChange={(e) => setData('name', e.target.value)}
                />

                <FormField 
                  type="password"
                  id="password"
                  name="password"
                  value={data.password}
                  label={t('session.new.password')}
                  className="mt-1 block w-full"
                  onChange={(e) => setData('password', e.target.value)}
                />

              <div className="flex justify-between">
                  <PrimaryButton
                      className="mt-4"
                      disabled={processing}
                      type="submit"
                  >
                    {t('session.new.Login')}
                  </PrimaryButton>

                  <SecondaryButton
                    as={Link}
                    href={new_registration_path()}
                    className="mt-4 cursor-pointer"
                  >
                    {t('registration.new.Register')}
                  </SecondaryButton>
                </div>
              </form>
            </div>
          </div>  
        </HomeLayout>
      )}
    </>
  );
}
