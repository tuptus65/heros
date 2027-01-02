import { Link, useForm } from "@inertiajs/react";
import FormField from "~/components/FormField";
import PrimaryButton from "~/components/PrimaryButton";
import SecondaryButton from "~/components/SecondaryButton";
import useI18n from "~/hooks/useI18n";
import HomeLayout from "~/layouts/HomeLayout";
import { registration_path, root_path } from "~/routes";

function New() {
  const {t,h} = useI18n();
  const { data, setData, post, processing, reset, errors } = useForm({
    user: {
      name: "",
      email: "",
      password: "",
      password_confirmation: ""
    }
  });

  const submit = (e) => {
    e.preventDefault();
    post(registration_path(), {
      onFinish: () => {
        setData((prev) => ({
          ...prev,
          user: {
            ...prev.user,
            password: "",
            password_confirmation: "",
          },
        }));
      },
    })    
  }

  return (
    <div className="flex flex-1 flex-col justify-center items-center">
      <div className="w-full max-w-md mx-auto bg-gray-50 rounded-md shadow-md" >
        <form onSubmit={submit} className="shadow-md p-6">
          <FormField 
            type="text"
            id="name"
            name="name"
            value={data.user.name}
            label={h('user','name')}
            className="mt-1 block w-full"
            onChange={(e) => setData('user.name', e.target.value)}
            error={errors?.name?.join(', ')}
          />

          <FormField 
            type="email"
            id="email"
            name="email"
            value={data.user.email}
            label={h('user','email')}
            className="mt-1 block w-full"
            onChange={(e) => setData('user.email', e.target.value)}
            error={errors?.email?.join(', ')}
          />

          <FormField 
            type="password"
            id="password"
            name="password"
            value={data.user.password}
            label={h('user','password')}
            className="mt-1 block w-full"
            onChange={(e) => setData('user.password', e.target.value)}
            error={errors?.password?.join(', ')}
          />

          <FormField 
            type="password"
            id="password_confirmation"
            name="password_confirmation"
            value={data.user.password_confirmation}
            label={h('user','password_confirmation')}
            className="mt-1 block w-full"
            onChange={(e) => setData('user.password_confirmation', e.target.value)}
            error={errors?.password_confirmation?.join(', ')}
          />

          <div className="flex justify-between">
            <PrimaryButton
                className="mt-4"
                disabled={processing}
                type="submit"
            >
              {t('registration.new.Register')}
            </PrimaryButton>

            <SecondaryButton
              as={Link}
              href={root_path()}
              className="mt-4 cursor-pointer"
            >
              {t('registration.new.Login')}
            </SecondaryButton>
          </div>
        </form>
      </div>
    </div>
  );
}

New.layout = (page) => <HomeLayout>{page}</HomeLayout>;
export default New;