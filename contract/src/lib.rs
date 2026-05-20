#![no_std]
use soroban_sdk::{contract, contractimpl, contracttype, Address, Env};

#[contracttype]
pub enum DataKey {
    // Maps an invoice ID to its details
    Invoice(u64),
    // Keeps track of the latest invoice ID
    NextInvoiceId,
}

#[contracttype]
pub struct Invoice {
    pub freelancer: Address,
    pub client: Address,
    pub amount: i128,
    pub token: Address,
    pub is_paid: bool,
}

#[contract]
pub struct LanceFxContract;

#[contractimpl]
impl LanceFxContract {
    /// Create a new invoice for a freelancer.
    /// Returns the newly created invoice ID.
    pub fn create_invoice(env: Env, freelancer: Address, client: Address, amount: i128, token: Address) -> u64 {
        freelancer.require_auth();

        let mut id: u64 = env.storage().instance().get(&DataKey::NextInvoiceId).unwrap_or(0);
        id += 1;

        let invoice = Invoice {
            freelancer,
            client,
            amount,
            token,
            is_paid: false,
        };

        env.storage().instance().set(&DataKey::Invoice(id), &invoice);
        env.storage().instance().set(&DataKey::NextInvoiceId, &id);

        id
    }

    /// Pay an outstanding invoice.
    /// Transfers stablecoins from the client to the freelancer.
    pub fn pay_invoice(env: Env, invoice_id: u64) {
        let mut invoice: Invoice = env.storage().instance().get(&DataKey::Invoice(invoice_id)).expect("Invoice not found");
        
        invoice.client.require_auth();

        if invoice.is_paid {
            panic!("Invoice is already paid");
        }

        // Logic to transfer stablecoins from client to freelancer
        let token_client = soroban_sdk::token::Client::new(&env, &invoice.token);
        token_client.transfer(&invoice.client, &invoice.freelancer, &invoice.amount);

        invoice.is_paid = true;
        env.storage().instance().set(&DataKey::Invoice(invoice_id), &invoice);
    }
}
