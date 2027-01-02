require 'rails_helper'

RSpec.describe "users/index", type: :view do
  before(:each) do
    assign(:users, [
      User.create!(
        name: "Name",
        email: "Email",
        password_digest: "Password Digest",
        token: "Token",
        confirmation_token: "Confirmation Token",
        is_admin: false
      ),
      User.create!(
        name: "Name",
        email: "Email",
        password_digest: "Password Digest",
        token: "Token",
        confirmation_token: "Confirmation Token",
        is_admin: false
      )
    ])
  end

  it "renders a list of users" do
    render
    cell_selector = 'div>div>div'
    assert_select cell_selector, text: Regexp.new("Name".to_s), count: 2
    assert_select cell_selector, text: Regexp.new("Email".to_s), count: 2
    assert_select cell_selector, text: Regexp.new("Password Digest".to_s), count: 2
    assert_select cell_selector, text: Regexp.new("Token".to_s), count: 2
    assert_select cell_selector, text: Regexp.new("Confirmation Token".to_s), count: 2
    assert_select cell_selector, text: Regexp.new(false.to_s), count: 2
  end
end
