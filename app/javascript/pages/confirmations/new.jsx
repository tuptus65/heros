import { useForm } from "@inertiajs/react";
import FormField from "~/components/FormField";
import PrimaryButton from "~/components/PrimaryButton";
import useI18n from "~/hooks/useI18n";
import HomeLayout from "~/layouts/HomeLayout";
import { confirmation_path } from "~/routes";

function New() {
  const { t } = useI18n();
  const { data, setData, post, errors, processing} = useForm({
    confirmation_token: ''
  })

  const submit = (e) => {
    e.preventDefault();

    post(confirmation_path(), {
      onFinish: () => {}
    })
  }

  return (
    <>
      <div className="flex flex-1 flex-col justify-center items-center">
        <div className="w-full max-w-md mx-auto bg-gray-50 rounded-md shadow-md" >
          {/*  */}
          <form onSubmit={submit} className="shadow-md p-6">
            <p className="mt-4 mx-2 text-center shadow shadow-gray-200 shadow-md">{t('registration.confirmation.message')}</p>
            <FormField 
              className="mt-4"
              type="text"
              name="confirmation_token"
              id="confirmation_token"
              label={t('registration.confirmation.code')}
              value={data.confirmation_token}
              onChange={(e) => setData('confirmation_token', e.target.value)}
              error={errors.base}
            />

            <PrimaryButton
              type="submit"
              disabled={processing}
              className="mt-4"
            >
              {t('common.Save')}
            </PrimaryButton>
          </form>
        </div>
      </div>
    </>
  );
}

New.layout = (page) => <HomeLayout>{page}</HomeLayout>;
export default New;