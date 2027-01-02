class SessionController < ApplicationController
  def new
    render inertia: true
  end

  def create
    user = User.find_by(name: params[:name])
    if user && user.authenticate(params[:password])
      if user.confirmed_at.nil?
        redirect_to confirmation_new_path and return
      end

      user.regenerate_token
      session[:token] = user.token
      redirect_to root_path
    else
      render inertia: "home/index", props: {
        errors: {
          base: "Invalid login or password"
        }
      }
    end
  end

  def destroy
    current_user.token = nil
    Current.user = nil
    session.delete(:token)
    redirect_to root_path
  end
end
