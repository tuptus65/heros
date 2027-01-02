class ConfirmationsController < ApplicationController
  def new
    render inertia: true
  end

  def create
    user = User.find_by(confirmation_token: params[:confirmation_token])
    if user.present?
      user.update_attribute(:confirmed_at, Time.now)
      user.update_attribute(:confirmation_token, nil)
      Current.user = user
      user.regenerate_token
      session[:token] = user.token
      redirect_to root_path
    else
      render inertia: "confirmations/new", props: {
        errors: {
          base: "Invalid confirmation token"
        }
      }
    end
  end
end
