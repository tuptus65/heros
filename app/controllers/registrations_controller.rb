class RegistrationsController < ApplicationController
  def new
    render inertia: true
  end

  def create
    user = User.new(user_params)
    if user.save
      send_confirmation(user)
      redirect_to new_confirmation_path
    else
      render inertia: "registrations/new", props: {
        errors: user.errors
      }
    end
  end

  private

  def user_params
    params.require(:user).permit(:name, :email, :password, :password_confirmation)
  end

  def send_confirmation(user)
    token = rand(100_000..999_999).to_s.rjust(6, "0")
    user.update_attribute(:confirmation_token, token)
    UserMailer.confirmation_email(user).deliver_later
  end
end
