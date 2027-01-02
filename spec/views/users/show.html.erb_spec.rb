require 'rails_helper'

RSpec.describe "users/show", type: :view do
  before(:each) do
    assign(:user, User.create!(
      name: "Name",
      email: "Email",
      password_digest: "Password Digest",
      token: "Token",
      confirmation_token: "Confirmation Token",
      is_admin: false
    ))
  end

  it "renders attributes in <p>" do
    render
    expect(rendered).to match(/Name/)
    expect(rendered).to match(/Email/)
    expect(rendered).to match(/Password Digest/)
    expect(rendered).to match(/Token/)
    expect(rendered).to match(/Confirmation Token/)
    expect(rendered).to match(/false/)
  end
end
