class CreateUsers < ActiveRecord::Migration[8.1]
  def change
    create_table :users do |t|
      t.string :name, null: false
      t.string :email, null: false
      t.string :password_digest
      t.string :token
      t.string :confirmation_token
      t.datetime :confirmed_at
      t.boolean :is_admin, null: false, default: false

      t.timestamps
    end

    add_index :users, :name, unique: true
    add_index :users, :email, unique: true
    add_index :users, :token
    add_index :users, :confirmation_token
  end
end
