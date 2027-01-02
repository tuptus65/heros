# frozen_string_literal: true

class InertiaController < ApplicationController
  # Share data with all Inertia responses
  # see https://inertia-rails.dev/guide/shared-data
  #   inertia_share user: -> { Current.user&.as_json(only: [:id, :name, :email]) }
  inertia_share do
    user_props = {}
    if log_in?
      user_props = {
        name: Current.user.name,
        canViewUsers: Current.user.is_admin
      }
    end
    {
      locale: I18n.locale,
      flash: -> { flash.to_hash }
    }.merge(user_props)
  end
end
