require 'rails_helper'

RSpec.describe "users/new", type: :view do
  before(:each) do
    assign(:user, User.new(
      name: "MyString",
      email: "MyString",
      password_digest: "MyString",
      token: "MyString",
      confirmation_token: "MyString",
      is_admin: false
    ))
  end

  it "renders new user form" do
    render

    assert_select "form[action=?][method=?]", users_path, "post" do

      assert_select "input[name=?]", "user[name]"

      assert_select "input[name=?]", "user[email]"

      assert_select "input[name=?]", "user[password_digest]"

      assert_select "input[name=?]", "user[token]"

      assert_select "input[name=?]", "user[confirmation_token]"

      assert_select "input[name=?]", "user[is_admin]"
    end
  end
end
