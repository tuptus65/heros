require 'rails_helper'

RSpec.describe "users/edit", type: :view do
  let(:user) {
    User.create!(
      name: "MyString",
      email: "MyString",
      password_digest: "MyString",
      token: "MyString",
      confirmation_token: "MyString",
      is_admin: false
    )
  }

  before(:each) do
    assign(:user, user)
  end

  it "renders the edit user form" do
    render

    assert_select "form[action=?][method=?]", user_path(user), "post" do

      assert_select "input[name=?]", "user[name]"

      assert_select "input[name=?]", "user[email]"

      assert_select "input[name=?]", "user[password_digest]"

      assert_select "input[name=?]", "user[token]"

      assert_select "input[name=?]", "user[confirmation_token]"

      assert_select "input[name=?]", "user[is_admin]"
    end
  end
end
