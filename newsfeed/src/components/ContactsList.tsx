import * as React from "react";
import { graphql } from "relay-runtime";
import { useFragment } from "react-relay";
import type { ContactsListFragment$key } from "../src/components/__generated__/ContactsListFragment.graphql";
import Card from "../src/components/Card";
import ContactRow from "../src/components/ContactRow";

export type Props = {
  viewer: ContactsListFragment$key;
};

const ContactsListFragment = graphql`
  fragment ContactsListFragment on Viewer {
    contacts {
      id
      ...ContactRowFragment
    }
  }
`;

export default function ContactsList({ viewer }: Props) {
  const data = useFragment(ContactsListFragment, viewer);
  return (
    <Card dim={true}>
      <h3>Contacts</h3>
      {data.contacts.map((contact) => (
        <ContactRow key={contact.id} contact={contact} />
      ))}
    </Card>
  );
}
