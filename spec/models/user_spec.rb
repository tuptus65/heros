require 'rails_helper'

# == Schema Information
#
# Table name: users
#
#  id                 :bigint           not null, primary key
#  confirmation_token :string
#  confirmed_at       :datetime
#  email              :string           not null
#  is_admin           :boolean          default(FALSE), not null
#  name               :string           not null
#  password_digest    :string
#  token              :string
#  created_at         :datetime         not null
#  updated_at         :datetime         not null
#
# Indexes
#
#  index_users_on_confirmation_token  (confirmation_token)
#  index_users_on_email               (email) UNIQUE
#  index_users_on_name                (name) UNIQUE
#  index_users_on_token               (token)
#
RSpec.describe User, type: :model do
  pending "add some examples to (or delete) #{__FILE__}"
end
