
import GroupPageContent from "@/components/HomeUi/GroupPageContent";
import { Group } from "@/types/home";
import axios from 'axios';
import { Suspense } from 'react';

export default async function GroupPage({ params }: { params: { groupName: string, id: string } }) {
     const resolvedParams = await params;
     const groupName = decodeURIComponent(resolvedParams.groupName);
     const id = resolvedParams.id;

     return (
          <Suspense fallback={<div>Loading...</div>}>
               <GroupPageContent
                    groupName={groupName}
                    id={id}
               />
          </Suspense>
     );
}

export async function generateStaticParams() {
     try {
          const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/group/list`);
          const data = response.data.data || response.data || [];



          if (!Array.isArray(data)) {
               console.error("Data is not an array:", data);
               return [];
          }

          return data.map((group: Group) => ({
               groupName: group.name.toLowerCase().replace(/ & |, |\s+/g, '-'), 
               id: group.id.toString(),
          }));
     } catch (error) {
          console.error("Error generating static params:", error);
          return [];
     }
}
