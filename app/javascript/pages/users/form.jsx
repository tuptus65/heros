import CheckboxField from "~/components/CheckboxField"
import FormField from "~/components/FormField"
import PrimaryButton from "~/components/PrimaryButton"
import useI18n from "~/hooks/useI18n"

export default function Form({ data, setData, processing, errors, submit, submitText }) {
  const { t, h } = useI18n()
  return (
    <>
      <form onSubmit={submit}>
        <FormField
          label = {h('user','name')}
          id="name"
          name="name"
          disabled={data.user.name ? true : false}
          value={data.user.name}
          error={errors?.user?.name.join(', ')}
          onChange={(e) => setData('user.name', e.target.value)}
        />

        <FormField
          label = {h('user','email')}
          id="email"
          name="email"
          value={data.user.email}
          error={errors?.user?.email.join(', ')}
          onChange={(e) => setData('user.email', e.target.value)}
          className="mt-3"
        />

        <FormField
          label = {h('user','password')}
          id="password"
          name="password"
          value={data.user.password}
          error={errors?.user?.password.join(', ')}
          onChange={(e) => setData('user.password', e.target.value)}
          className="mt-3"
        />

        <FormField
          label = {h('user','confirmed_at')}
          id="confirmed_at"
          name="confirmed_at"
          type="datetime-local"
          disabled={true}
          value={data.user.confirmed_at}
          error={errors?.user?.confirmed_at.join(', ')}
          onChange={(e) => setData('user.confirmed_at', e.target.value)}
          className="mt-3"
        />

        <CheckboxField 
          label={h('user','is_admin')}
          id="is_admin"
          name="is_admin"
          checked={data.user.is_admin}
          onChange={(e) => setData('user.is_admin', e.target.checked)}
          className="mt-3"
        />
        <PrimaryButton
          type="submit"
          className="mt-3"
        >
          {submitText}
        </PrimaryButton>
      </form>
    </>
  )
}
