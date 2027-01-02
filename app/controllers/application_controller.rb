class ApplicationController < ActionController::Base
  # Only allow modern browsers supporting webp images, web push, badges, import maps, CSS nesting, and CSS :has.
  allow_browser versions: :modern
  include Pagy::Method

  before_action :set_current_user

  helper_method :current_user, :log_in?

  def current_user
    @current_user ||= Current.user
  end

  def log_in?
    !!current_user
  end

  def admin?
    !!current_user&.is_admin?
  end

  private

  def set_current_user
    Current.user = User.unscoped.find_by(token: session[:token]) if session[:token]
  end

  def require_admin
    return if admin?

    respond_to do |format|
      format.html { redirect_to root_path, alert: "Brak uprawnień.", status: :forbidden }
      format.json { render json: { error: "Forbidden" }, status: :forbidden }
    end
  end
end
